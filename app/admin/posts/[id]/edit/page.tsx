"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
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
  Trash2,
} from "lucide-react";
import { AdminShell } from "@/components/admin";

const categories = [
  { value: "project-cargo", label: "Project Cargo" },
  { value: "b3-hazmat", label: "B3/Hazmat" },
  { value: "customs", label: "Customs & Regulations" },
  { value: "medical", label: "Medical & Pharma" },
  { value: "warehouse", label: "Warehousing" },
  { value: "industry-news", label: "Industry News" },
  { value: "tips", label: "Tips & Guides" },
];

// Mock data - replace with actual API call
const mockPosts: Record<
  string,
  {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    category: string;
    featuredImage: string;
    status: "draft" | "published";
    seoKeywords: string[];
    seoDescription: string;
  }
> = {
  "1": {
    title: "Complete Guide to Heavy Equipment Transport in Indonesia",
    slug: "heavy-equipment-transport-guide",
    excerpt: "Learn everything about transporting heavy equipment safely across Indonesia.",
    content: "# Heavy Equipment Transport Guide\n\nThis is a comprehensive guide...",
    category: "project-cargo",
    featuredImage: "",
    status: "published",
    seoKeywords: ["heavy equipment", "transport", "logistics", "indonesia"],
    seoDescription:
      "Complete guide to heavy equipment transport in Indonesia. Learn safety protocols and regulations.",
  },
  "2": {
    title: "Understanding B3/Hazmat Shipping Requirements",
    slug: "b3-hazmat-shipping-requirements",
    excerpt: "Essential guide to hazardous materials shipping compliance.",
    content: "# B3/Hazmat Shipping\n\nHazardous materials require special handling...",
    category: "b3-hazmat",
    featuredImage: "",
    status: "published",
    seoKeywords: ["hazmat", "b3", "dangerous goods", "shipping"],
    seoDescription: "Understanding B3/Hazmat shipping requirements and compliance in Indonesia.",
  },
};

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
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

  // Load post data
  useEffect(() => {
    const loadPost = async () => {
      setIsLoading(true);
      try {
        // TODO: Replace with actual API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        const post = mockPosts[postId];
        if (post) {
          setFormData(post);
        }
      } catch (error) {
        console.error("Failed to load post:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadPost();
  }, [postId]);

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
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.warn("Updating post:", { ...formData, status });
      router.push("/admin/posts");
    } catch (error) {
      console.error("Failed to save post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.warn("Deleting post:", postId);
      router.push("/admin/posts");
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  const toolbarButtons = [
    { icon: Bold, label: "Bold" },
    { icon: Italic, label: "Italic" },
    { icon: Heading1, label: "Heading 1" },
    { icon: Heading2, label: "Heading 2" },
    { icon: List, label: "Bullet List" },
    { icon: ListOrdered, label: "Numbered List" },
    { icon: Quote, label: "Quote" },
    { icon: Code, label: "Code" },
    { icon: LinkIcon, label: "Link" },
  ];

  if (isLoading) {
    return (
      <AdminShell user={user}>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin w-8 h-8 border-4 border-[var(--brand-primary)] border-t-transparent rounded-full" />
        </div>
      </AdminShell>
    );
  }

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
              <h1 className="font-display text-2xl font-bold">Edit Post</h1>
              <p className="text-sm text-[var(--text-muted)]">Update your article</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowDeleteModal(true)}
              className="btn btn-secondary btn-md text-red-500 hover:bg-red-500/10"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="btn btn-secondary btn-md"
            >
              <Eye className="w-5 h-5" />
              {showPreview ? "Edit" : "Preview"}
            </button>
            <button
              onClick={() => handleSubmit("draft")}
              disabled={isSubmitting || !formData.title}
              className="btn btn-secondary btn-md"
            >
              Save Draft
            </button>
            <button
              onClick={() => handleSubmit("published")}
              disabled={isSubmitting || !formData.title || !formData.content}
              className="btn btn-primary btn-md"
            >
              <Save className="w-5 h-5" />
              Update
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
              <label className="block text-sm font-medium mb-2">Content</label>
              <div className="flex flex-wrap gap-1 p-2 bg-[var(--surface-muted)] rounded-t-lg border border-[var(--border-default)] border-b-0">
                {toolbarButtons.map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    title={btn.label}
                    className="p-2 rounded hover:bg-[var(--surface-card)] transition-colors"
                  >
                    <btn.icon className="w-4 h-4" />
                  </button>
                ))}
                <div className="flex-1" />
                <button
                  type="button"
                  title="Add Image"
                  className="p-2 rounded hover:bg-[var(--surface-card)] transition-colors"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>
              </div>

              {showPreview ? (
                <div className="min-h-[400px] p-4 border border-[var(--border-default)] rounded-b-lg prose prose-sm max-w-none">
                  {formData.content || (
                    <p className="text-[var(--text-muted)]">Nothing to preview yet...</p>
                  )}
                </div>
              ) : (
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write your content in Markdown..."
                  className="input-field min-h-[400px] rounded-t-none font-mono text-sm"
                />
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
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delete confirmation modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="surface-card p-6 max-w-md w-full mx-4"
            >
              <h3 className="font-semibold text-lg mb-2">Delete Post?</h3>
              <p className="text-[var(--text-muted)] mb-4">
                This action cannot be undone. The post will be permanently deleted.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="btn btn-secondary btn-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="btn btn-primary btn-md bg-red-500 hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
