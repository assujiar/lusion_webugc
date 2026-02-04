"use client";

import { useState, createContext, useContext, useCallback, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { cn } from "@/lib/utils";

// Context for accordion state
interface AccordionContextValue {
  openItems: Set<string>;
  toggleItem: (id: string) => void;
  allowMultiple: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("Accordion components must be used within an Accordion");
  }
  return context;
}

interface AccordionProps {
  children: React.ReactNode;
  /** Allow multiple items to be open at once */
  allowMultiple?: boolean;
  /** Default open item IDs */
  defaultOpen?: string[];
  /** Additional className */
  className?: string;
}

/**
 * Accordion - Expandable content sections with smooth animations.
 *
 * Features:
 * - Smooth height animation using framer-motion
 * - Single or multiple open items
 * - Keyboard accessible
 * - prefers-reduced-motion support
 *
 * @example
 * <Accordion>
 *   <AccordionItem id="item-1" title="Section 1">
 *     Content for section 1
 *   </AccordionItem>
 *   <AccordionItem id="item-2" title="Section 2">
 *     Content for section 2
 *   </AccordionItem>
 * </Accordion>
 */
export function Accordion({
  children,
  allowMultiple = false,
  defaultOpen = [],
  className,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set(defaultOpen));

  const toggleItem = useCallback(
    (id: string) => {
      setOpenItems((prev) => {
        const newSet = new Set(prev);

        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          if (!allowMultiple) {
            newSet.clear();
          }
          newSet.add(id);
        }

        return newSet;
      });
    },
    [allowMultiple]
  );

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem, allowMultiple }}>
      <div className={cn("divide-y divide-[var(--border-default)]", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  /** Unique identifier for the item */
  id: string;
  /** Title displayed in the trigger */
  title: string;
  /** Content to show when expanded */
  children: React.ReactNode;
  /** Optional icon to show before title */
  icon?: React.ReactNode;
  /** Additional className for the item */
  className?: string;
  /** Disable the item */
  disabled?: boolean;
}

/**
 * AccordionItem - Individual accordion section.
 */
export function AccordionItem({
  id,
  title,
  children,
  icon,
  className,
  disabled = false,
}: AccordionItemProps) {
  const { openItems, toggleItem } = useAccordionContext();
  const { prefersReducedMotion } = useUIStore();
  const uniqueId = useId();

  const isOpen = openItems.has(id);
  const contentId = `accordion-content-${uniqueId}`;
  const triggerId = `accordion-trigger-${uniqueId}`;

  const handleToggle = () => {
    if (!disabled) {
      toggleItem(id);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggle();
    }
  };

  // Animation variants
  const contentVariants = {
    collapsed: {
      height: 0,
      opacity: 0,
    },
    expanded: {
      height: "auto",
      opacity: 1,
    },
  };

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        height: { duration: 0.3, ease: [0.25, 0.4, 0.25, 1] },
        opacity: { duration: 0.25, ease: "easeOut" },
      };

  return (
    <div className={cn("group", className)}>
      {/* Trigger */}
      <button
        id={triggerId}
        type="button"
        role="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex w-full items-center justify-between py-4 text-left",
          "transition-colors duration-200",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2",
          disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:text-[var(--brand-primary)]"
        )}
      >
        <span className="flex items-center gap-3">
          {icon && <span className="flex-shrink-0 text-[var(--brand-primary)]">{icon}</span>}
          <span className="font-display font-semibold text-[var(--text)]">{title}</span>
        </span>

        {/* Chevron indicator */}
        <motion.span
          className="flex-shrink-0 text-[var(--text-muted)]"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            role="region"
            aria-labelledby={triggerId}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={contentVariants}
            transition={transition}
            className="overflow-hidden"
          >
            <div className="pb-4 text-[var(--text-secondary)]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Simple standalone accordion for FAQ-style usage
interface SimpleAccordionProps {
  items: Array<{
    id: string;
    title: string;
    content: React.ReactNode;
  }>;
  allowMultiple?: boolean;
  className?: string;
}

/**
 * SimpleAccordion - Pre-composed accordion for simple use cases.
 */
export function SimpleAccordion({ items, allowMultiple = false, className }: SimpleAccordionProps) {
  return (
    <Accordion allowMultiple={allowMultiple} className={className}>
      {items.map((item) => (
        <AccordionItem key={item.id} id={item.id} title={item.title}>
          {item.content}
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export default Accordion;
