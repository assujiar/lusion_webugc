"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Save,
  Eye,
  Image as ImageIcon,
  X,
  Plus,
  Bold,
  Italic,
  List,
  ListOrdered,
  Link as LinkIcon,
  Heading1,
  Heading2,
  Quote,
  Code,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Underline,
  FileCode,
  FileText,
  Columns,
} from "lucide-react";
import { AdminShell } from "@/components/admin";
import { cn } from "@/lib/utils";

const categories = [
  { value: "project-cargo", label: "Project Cargo" },
  { value: "b3-hazmat", label: "B3/Hazmat" },
  { value: "customs", label: "Customs & Regulations" },
  { value: "medical", label: "Medical & Pharma" },
  { value: "warehouse", label: "Warehousing" },
  { value: "industry-news", label: "Industry News" },
  { value: "tips", label: "Tips & Guides" },
];

export default function NewPostPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Editor modes: 'richtext' or 'html'
  const [editorMode, setEditorMode] = useState<"richtext" | "html">("richtext");
  // For HTML mode: 'split', 'raw', or 'preview'
  const [htmlView, setHtmlView] = useState<"split" | "raw" | "preview">("split");

  const richTextRef = useRef<HTMLDivElement>(null);
  const [htmlContent, setHtmlContent] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    category: "",
    featuredImage: "",
    status: "draft" as "draft" | "published",
    seoKeywords: [] as string[],
    seoDescription: "",
  });

  const [newKeyword, setNewKeyword] = useState("");

  const user = {
    email: "admin@ugcargo.co.id",
    name: "Admin User",
    role: "admin",
  };

  // Sync rich text to HTML
  const syncRichTextToHtml = useCallback(() => {
    if (richTextRef.current) {
      setHtmlContent(richTextRef.current.innerHTML);
    }
  }, []);

  // Sync HTML to rich text
  const syncHtmlToRichText = useCallback((html: string) => {
    if (richTextRef.current) {
      richTextRef.current.innerHTML = html;
    }
  }, []);

  // Handle HTML input change
  const handleHtmlChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newHtml = e.target.value;
    setHtmlContent(newHtml);
    syncHtmlToRichText(newHtml);
  };

  // Handle rich text changes
  const handleRichTextInput = () => {
    syncRichTextToHtml();
  };

  // Execute rich text commands
  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    richTextRef.current?.focus();
    syncRichTextToHtml();
  };

  // Auto-generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title),
    });
  };

  const addKeyword = () => {
    if (newKeyword.trim() && !formData.seoKeywords.includes(newKeyword.trim())) {
      setFormData({
        ...formData,
        seoKeywords: [...formData.seoKeywords, newKeyword.trim()],
      });
      setNewKeyword("");
    }
  };

  const removeKeyword = (keyword: string) => {
    setFormData({
      ...formData,
      seoKeywords: formData.seoKeywords.filter((k) => k !== keyword),
    });
  };

  const handleKeywordKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addKeyword();
    }
  };

  const handleSubmit = async (status: "draft" | "published") => {
    setIsSubmitting(true);
    try {
      const content = editorMode === "html" ? htmlContent : richTextRef.current?.innerHTML || "";
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.warn("Saving post:", { ...formData, content, status });
      router.push("/admin/posts");
    } catch (error) {
      console.error("Failed to save post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Rich text toolbar buttons
  type ToolbarButton =
    | { type: "divider" }
    | {
        icon: React.ComponentType<{ className?: string }>;
        label: string;
        command: string;
        value?: string;
        promptValue?: boolean;
      };

  const toolbarButtons: ToolbarButton[] = [
    { icon: Bold, label: "Bold", command: "bold" },
    { icon: Italic, label: "Italic", command: "italic" },
    { icon: Underline, label: "Underline", command: "underline" },
    { type: "divider" },
    { icon: Heading1, label: "Heading 1", command: "formatBlock", value: "h1" },
    { icon: Heading2, label: "Heading 2", command: "formatBlock", value: "h2" },
    { type: "divider" },
    { icon: List, label: "Bullet List", command: "insertUnorderedList" },
    { icon: ListOrdered, label: "Numbered List", command: "insertOrderedList" },
    { icon: Quote, label: "Quote", command: "formatBlock", value: "blockquote" },
    { type: "divider" },
    { icon: AlignLeft, label: "Align Left", command: "justifyLeft" },
    { icon: AlignCenter, label: "Align Center", command: "justifyCenter" },
    { icon: AlignRight, label: "Align Right", command: "justifyRight" },
    { type: "divider" },
    { icon: LinkIcon, label: "Link", command: "createLink", promptValue: true },
    { icon: Code, label: "Code", command: "formatBlock", value: "pre" },
  ];

  return (
    <AdminShell user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/posts"
              className="p-2 rounded-lg hover:bg-[var(--surface-muted)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-display text-2xl font-bold">New Post</h1>
              <p className="text-sm text-[var(--text-muted)]">Create a new article or blog post</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleSubmit("draft")}
              disabled={isSubmitting || !formData.title}
              className="btn btn-secondary btn-md"
            >
              Save Draft
            </button>
            <button
              onClick={() => handleSubmit("published")}
              disabled={isSubmitting || !formData.title || !htmlContent}
              className="btn btn-primary btn-md"
            >
              <Save className="w-5 h-5" />
              Publish
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div className="surface-card p-6">
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={handleTitleChange}
                placeholder="Enter post title..."
                className="input-field text-xl font-semibold"
              />
              <div className="mt-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span>Slug:</span>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="flex-1 bg-transparent border-none outline-none text-[var(--brand-primary)]"
                />
              </div>
            </div>

            {/* Content Editor */}
            <div className="surface-card p-6">
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium">Content</label>

                {/* Editor Mode Toggle */}
                <div className="flex items-center gap-2">
                  <div className="flex border border-[var(--border-default)] rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setEditorMode("richtext")}
                      className={cn(
                        "px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors",
                        editorMode === "richtext"
                          ? "bg-[var(--brand-primary)] text-white"
                          : "hover:bg-[var(--surface-muted)]"
                      )}
                    >
                      <FileText className="w-4 h-4" />
                      Rich Text
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditorMode("html");
                        syncRichTextToHtml();
                      }}
                      className={cn(
                        "px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors",
                        editorMode === "html"
                          ? "bg-[var(--brand-primary)] text-white"
                          : "hover:bg-[var(--surface-muted)]"
                      )}
                    >
                      <FileCode className="w-4 h-4" />
                      HTML
                    </button>
                  </div>
                </div>
              </div>

              {editorMode === "richtext" ? (
                <>
                  {/* Rich Text Toolbar */}
                  <div className="flex flex-wrap gap-1 p-2 bg-[var(--surface-muted)] rounded-t-lg border border-[var(--border-default)] border-b-0">
                    {toolbarButtons.map((btn, index) => {
                      if ("type" in btn && btn.type === "divider") {
                        return (
                          <div key={index} className="w-px h-6 bg-[var(--border-default)] mx-1" />
                        );
                      }
                      const toolBtn = btn as {
                        icon: React.ComponentType<{ className?: string }>;
                        label: string;
                        command: string;
                        value?: string;
                        promptValue?: boolean;
                      };
                      const Icon = toolBtn.icon;
                      return (
                        <button
                          key={toolBtn.label}
                          type="button"
                          title={toolBtn.label}
                          onClick={() => {
                            if (toolBtn.promptValue) {
                              const value = prompt(`Enter ${toolBtn.label}:`);
                              if (value) execCommand(toolBtn.command, value);
                            } else {
                              execCommand(toolBtn.command, toolBtn.value);
                            }
                          }}
                          className="p-2 rounded hover:bg-[var(--surface-card)] transition-colors"
                        >
                          <Icon className="w-4 h-4" />
                        </button>
                      );
                    })}
                    <div className="flex-1" />
                    <button
                      type="button"
                      title="Add Image"
                      className="p-2 rounded hover:bg-[var(--surface-card)] transition-colors"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Rich Text Editor */}
                  <div
                    ref={richTextRef}
                    contentEditable
                    onInput={handleRichTextInput}
                    className="min-h-[400px] p-4 border border-[var(--border-default)] rounded-b-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/20 prose prose-sm max-w-none"
                    style={{ minHeight: "400px" }}
                  />
                </>
              ) : (
                <>
                  {/* HTML Mode View Toggle */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex border border-[var(--border-default)] rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setHtmlView("split")}
                        className={cn(
                          "px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors",
                          htmlView === "split"
                            ? "bg-[var(--brand-primary)] text-white"
                            : "hover:bg-[var(--surface-muted)]"
                        )}
                      >
                        <Columns className="w-4 h-4" />
                        Split View
                      </button>
                      <button
                        type="button"
                        onClick={() => setHtmlView("raw")}
                        className={cn(
                          "px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors",
                          htmlView === "raw"
                            ? "bg-[var(--brand-primary)] text-white"
                            : "hover:bg-[var(--surface-muted)]"
                        )}
                      >
                        <Code className="w-4 h-4" />
                        Raw HTML
                      </button>
                      <button
                        type="button"
                        onClick={() => setHtmlView("preview")}
                        className={cn(
                          "px-3 py-1.5 text-sm font-medium flex items-center gap-1.5 transition-colors",
                          htmlView === "preview"
                            ? "bg-[var(--brand-primary)] text-white"
                            : "hover:bg-[var(--surface-muted)]"
                        )}
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                    </div>
                  </div>

                  {/* HTML Editor */}
                  {htmlView === "split" ? (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Raw HTML */}
                      <div>
                        <p className="text-xs text-[var(--text-muted)] mb-1">Raw HTML</p>
                        <textarea
                          value={htmlContent}
                          onChange={handleHtmlChange}
                          placeholder="<p>Write your HTML here...</p>"
                          className="input-field min-h-[400px] font-mono text-sm"
                          spellCheck={false}
                        />
                      </div>
                      {/* Preview */}
                      <div>
                        <p className="text-xs text-[var(--text-muted)] mb-1">Preview</p>
                        <div
                          className="min-h-[400px] p-4 border border-[var(--border-default)] rounded-lg bg-white prose prose-sm max-w-none overflow-auto"
                          dangerouslySetInnerHTML={{ __html: htmlContent }}
                        />
                      </div>
                    </div>
                  ) : htmlView === "raw" ? (
                    <textarea
                      value={htmlContent}
                      onChange={handleHtmlChange}
                      placeholder="<p>Write your HTML here...</p>"
                      className="input-field min-h-[400px] font-mono text-sm"
                      spellCheck={false}
                    />
                  ) : (
                    <div
                      contentEditable
                      onInput={(e) => setHtmlContent(e.currentTarget.innerHTML)}
                      dangerouslySetInnerHTML={{ __html: htmlContent }}
                      className="min-h-[400px] p-4 border border-[var(--border-default)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/20 prose prose-sm max-w-none"
                    />
                  )}
                </>
              )}
            </div>

            {/* Excerpt */}
            <div className="surface-card p-6">
              <label className="block text-sm font-medium mb-2">Excerpt</label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="Brief summary of the post..."
                rows={3}
                className="input-field"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish settings */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Publish</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as "draft" | "published" })
                    }
                    className="input-field"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Select category...</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">Featured Image</h3>
              {formData.featuredImage ? (
                <div className="relative aspect-video rounded-lg overflow-hidden bg-[var(--surface-muted)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={formData.featuredImage}
                    alt="Featured"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setFormData({ ...formData, featuredImage: "" })}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button className="w-full aspect-video rounded-lg border-2 border-dashed border-[var(--border-default)] flex flex-col items-center justify-center gap-2 hover:border-[var(--brand-primary)] hover:bg-[var(--surface-muted)] transition-colors">
                  <ImageIcon className="w-8 h-8 text-[var(--text-muted)]" />
                  <span className="text-sm text-[var(--text-muted)]">Click to upload</span>
                </button>
              )}
            </div>

            {/* SEO Settings */}
            <div className="surface-card p-6">
              <h3 className="font-semibold mb-4">SEO Settings</h3>
              <div className="space-y-4">
                {/* SEO Description */}
                <div>
                  <label className="block text-sm font-medium mb-2">Meta Description</label>
                  <textarea
                    value={formData.seoDescription}
                    onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                    placeholder="SEO description for search engines..."
                    rows={3}
                    className="input-field text-sm"
                  />
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {formData.seoDescription.length}/160 characters
                  </p>
                </div>

                {/* SEO Keywords */}
                <div>
                  <label className="block text-sm font-medium mb-2">SEO Keywords</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyPress={handleKeywordKeyPress}
                      placeholder="Add keyword..."
                      className="input-field flex-1"
                    />
                    <button type="button" onClick={addKeyword} className="btn btn-secondary btn-md">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Keywords list */}
                  {formData.seoKeywords.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-wrap gap-2 mt-3"
                    >
                      {formData.seoKeywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] rounded-full text-sm"
                        >
                          {keyword}
                          <button
                            type="button"
                            onClick={() => removeKeyword(keyword)}
                            className="hover:bg-[var(--brand-primary)]/20 rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </motion.div>
                  )}
                  <p className="text-xs text-[var(--text-muted)] mt-2">
                    Press Enter to add keyword. No limit on number of keywords.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
