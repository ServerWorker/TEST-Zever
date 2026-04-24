import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/store/jewelryStore";
import { JewelryCard } from "@/components/sections/JewelryCard";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
  head: () => ({
    meta: [{ title: "Admin Dashboard — Zevar" }],
  }),
});

const INITIAL_FORM = {
  title: "",
  description: "",
  material: "",
  price: "",
  imageUrl: "",
};

function AdminDashboard() {
  const { isAdminLoggedIn, items, logout, addItem } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Guard — redirect if not logged in
  if (!isAdminLoggedIn) {
    navigate({ to: "/admin/login" });
    return null;
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const uploadToCloudinary = async (file: File) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary configuration missing");
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!res.ok) throw new Error("Upload failed");
    const data = await res.json();
    return data.secure_url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return alert("Please upload an image.");
    
    setUploading(true);
    try {
      // 1. Upload to Cloudinary
      const imageUrl = await uploadToCloudinary(selectedFile);
      
      // 2. Save to Supabase via store
      await addItem({ ...form, imageUrl });
      
      setForm(INITIAL_FORM);
      setPreview(null);
      setSelectedFile(null);
      if (fileRef.current) fileRef.current.value = "";
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Upload error:", err);
      alert("Error uploading image. Please check Cloudinary config.");
    } finally {
      setUploading(false);
    }
  };

  const field = (
    key: keyof typeof INITIAL_FORM,
    label: string,
    placeholder: string,
    textarea = false
  ) => (
    <div className="space-y-1.5">
      <label className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">{label}</label>
      {textarea ? (
        <textarea
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          placeholder={placeholder}
          rows={3}
          required
          className="w-full rounded-xl border border-[var(--gold)]/20 bg-[var(--obsidian-2)] px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition resize-none focus:border-[var(--gold)]/60 focus:ring-1 focus:ring-[var(--gold)]/30"
        />
      ) : (
        <input
          type="text"
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          placeholder={placeholder}
          required
          className="w-full rounded-xl border border-[var(--gold)]/20 bg-[var(--obsidian-2)] px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition focus:border-[var(--gold)]/60 focus:ring-1 focus:ring-[var(--gold)]/30"
        />
      )}
    </div>
  );

  return (
    <div className="relative min-h-screen pb-20">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[var(--gold)] blur-[180px]" />
      </div>

      <div className="container mx-auto max-w-6xl px-6 pt-10">
        {/* Header bar */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]/70">Owner Dashboard</div>
            <h1 className="font-playfair mt-1 text-4xl">Manage Collection</h1>
          </div>
          <button
            onClick={() => { logout(); navigate({ to: "/" }); }}
            className="rounded-full border border-[var(--gold)]/30 px-5 py-2 text-xs uppercase tracking-widest text-[var(--gold)] transition hover:bg-[var(--gold)]/10"
          >
            Log Out
          </button>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Upload form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="glass-gold rounded-3xl p-7">
              <h2 className="font-playfair mb-6 text-2xl">Add New Item</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                {field("title", "Title", "e.g. Bridal Haaram Set")}
                {field("description", "Description", "Describe the piece…", true)}
                {field("material", "Material", "e.g. 22K Gold & Ruby")}
                {field("price", "Price", "e.g. ₹1,25,000")}

                {/* Image upload */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">
                    Image
                  </label>
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[var(--gold)]/25 bg-[var(--obsidian-2)] p-6 text-center transition hover:border-[var(--gold)]/50"
                  >
                    {preview ? (
                      <img
                        src={preview}
                        alt="preview"
                        className="h-40 w-full rounded-xl object-cover"
                      />
                    ) : (
                      <>
                        <div className="text-3xl text-[var(--gold)]/40">⬆</div>
                        <div className="text-xs text-muted-foreground">
                          Click to upload a photo
                        </div>
                      </>
                    )}
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </div>
                </div>

                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-[var(--gold)]/10 p-3 text-center text-xs text-[var(--gold)]"
                  >
                    ✓ Item added to collection!
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full rounded-full bg-gradient-gold py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--obsidian)] shadow-gold transition hover:shadow-gold-lg disabled:opacity-60"
                >
                  {uploading ? "Adding…" : "Add to Collection"}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Live preview grid */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-playfair text-2xl">
                Live Collection{" "}
                <span className="ml-2 text-base text-[var(--gold)]">({items.length})</span>
              </h2>
            </div>

            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-64 items-center justify-center rounded-3xl border border-dashed border-[var(--gold)]/20 text-muted-foreground"
              >
                No items yet — upload your first piece!
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {items.map((item, i) => (
                  <JewelryCard key={item.id} item={item} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
