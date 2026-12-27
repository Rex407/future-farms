"use client";

import { useEffect, useState } from "react";
import { useSiteContent } from "./SiteContentProvider";
import { COPY_FIELDS, GALLERY_FIELDS, IMAGE_FIELDS } from "../data/siteContent";
import { SERVICES } from "../data/services";
import { getSupabase } from "../lib/supabase";

const tabs = ["Images", "Page galleries", "Page text", "Services", "Contact details"];

export default function AdminDashboard() {
  const supabase = getSupabase();
  const { content, setContent, loadError } = useSiteContent();
  const [user, setUser] = useState(null);
  const [draft, setDraft] = useState(content);
  const [tab, setTab] = useState(tabs[0]);
  const [galleryPage, setGalleryPage] = useState(GALLERY_FIELDS[0].key);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [uploading, setUploading] = useState("");

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    if (!supabase) {
      setCheckingSession(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError) setError(sessionError.message);
      setUser(data.session?.user || null);
      setCheckingSession(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setUser(session?.user || null);
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  function updateDraft(section, key, value) {
    setDraft((current) => ({
      ...current,
      [section]: { ...current[section], [key]: value },
    }));
    setNotice("");
  }

  async function signIn(event) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      if (data.user?.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        setError("This account is not assigned the site administrator role.");
      }
    } catch (signInError) {
      setError(signInError.message || "Unable to sign in. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    if (!supabase) return;
    setBusy(true);
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;
      setError("");
      setNotice("");
    } catch (signOutError) {
      setError(signOutError.message || "Unable to sign out.");
    } finally {
      setBusy(false);
    }
  }

  async function uploadImage(key, file) {
    if (!supabase || !file) return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setError("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be 10 MB or smaller.");
      return;
    }

    async function uploadGalleryImage(page, slot, file) {
      if (!supabase || !file) return;
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        setError("Choose a JPG, PNG, or WebP image.");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError("Image must be 10 MB or smaller.");
        return;
      }

      const uploadKey = `${page}-${slot}`;
      setUploading(uploadKey);
      setError("");
      setNotice("");
      try {
        const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
        const path = `${page}/gallery-${slot + 1}/${crypto.randomUUID()}.${extension}`;
        const { data, error: uploadError } = await supabase.storage
          .from("future-farms")
          .upload(path, file, { contentType: file.type, upsert: false });
        if (uploadError) throw uploadError;

        const { data: publicData } = supabase.storage.from("future-farms").getPublicUrl(data.path);
        setDraft((current) => ({
          ...current,
          galleries: {
            ...current.galleries,
            [page]: current.galleries[page].map((image, index) =>
              index === slot ? { ...image, src: publicData.publicUrl } : image,
            ),
          },
        }));
        setNotice("Gallery image uploaded. Save changes to publish it on the website.");
      } catch (uploadError) {
        setError(uploadError.message || "Unable to upload this image. Check your connection and try again.");
      } finally {
        setUploading("");
      }
    }

    function updateGalleryImage(page, slot, key, value) {
      setDraft((current) => ({
        ...current,
        galleries: {
          ...current.galleries,
          [page]: current.galleries[page].map((image, index) =>
            index === slot ? { ...image, [key]: value } : image,
          ),
        },
      }));
      setNotice("");
    }

    setUploading(key);
    setError("");
    setNotice("");
    try {
      const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
      const path = `${key}/${crypto.randomUUID()}.${extension}`;
      const { data, error: uploadError } = await supabase.storage
        .from("future-farms")
        .upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;

      const { data: publicData } = supabase.storage.from("future-farms").getPublicUrl(data.path);
      updateDraft("images", key, publicData.publicUrl);
      setNotice("Image uploaded. Save changes to publish it on the website.");
    } catch (uploadError) {
      setError(uploadError.message || "Unable to upload this image. Check your connection and try again.");
    } finally {
      setUploading("");
    }
  }

  async function saveChanges(event) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { data, error: saveError } = await supabase
        .from("site_content")
        .update({ content: draft, updated_at: new Date().toISOString() })
        .eq("id", "main")
        .select("content")
        .single();
      if (saveError) throw saveError;

      const saved = {
        ...content,
        ...data.content,
        images: { ...content.images, ...data.content.images },
        galleries: Object.fromEntries(
          Object.keys(content.galleries).map((key) => [
            key,
            content.galleries[key].map((image, index) => ({
              ...image,
              ...(data.content.galleries?.[key]?.[index] || {}),
            })),
          ]),
        ),
        copy: { ...content.copy, ...data.content.copy },
        serviceDescriptions: { ...content.serviceDescriptions, ...data.content.serviceDescriptions },
        contact: { ...content.contact, ...data.content.contact },
      };
      setContent(saved);
      setDraft(saved);
      setNotice("Changes saved and published to the website.");
    } catch (saveError) {
      setError(saveError.message || "Unable to save changes. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!supabase) {
    return (
      <section className="admin-page">
        <div className="admin-panel admin-setup">
          <p className="section-kicker">Site administration</p>
          <h1>Connect Supabase to enable the admin page.</h1>
          <p>Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to your local <code>.env.local</code> and your hosting environment, then restart or redeploy.</p>
          <p>Follow the instructions in the project’s <code>ADMIN_SETUP.md</code> file. Never put a service-role key in the browser or commit it to the repository.</p>
        </div>
      </section>
    );
  }

  if (checkingSession) {
    return <section className="admin-page"><div className="admin-panel">Checking administrator session…</div></section>;
  }

  if (!user || user.app_metadata?.role !== "admin") {
    return (
      <section className="admin-page">
        <form className="admin-panel admin-login" onSubmit={signIn}>
          <p className="section-kicker">Future Farms CMS</p>
          <h1>Administrator sign in</h1>
          <p>Sign in with the administrator account configured in Supabase.</p>
          <label>Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          {loadError && <p className="admin-message error" role="alert">Shared content is not set up yet: {loadError}</p>}
          {error && <p className="admin-message error" role="alert">{error}</p>}
          <button className="btn" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        </form>
      </section>
    );
  }

  return (
    <section className="admin-page">
      <div className="wrap admin-wrap">
        <div className="admin-heading">
          <div><p className="section-kicker">Future Farms CMS</p><h1>Manage your website</h1></div>
          <button className="admin-signout" type="button" onClick={signOut} disabled={busy}>Sign out</button>
        </div>
        <p className="admin-intro">Upload images and edit the copy that appears across your public website.</p>
        {loadError && <p className="admin-message error" role="alert">Shared content could not be loaded: {loadError}</p>}
        <form onSubmit={saveChanges}>
          <div className="admin-tabs" role="tablist" aria-label="Content sections">
            {tabs.map((name) => (
              <button key={name} type="button" role="tab" aria-selected={tab === name} className={tab === name ? "active" : ""} onClick={() => setTab(name)}>{name}</button>
            ))}
          </div>

          {tab === "Images" && (
            <div className="admin-card-grid">
              {IMAGE_FIELDS.map(({ key, label }) => (
                <article className="admin-card image-admin-card" key={key}>
                  <h2>{label}</h2>
                  <img src={draft.images[key]} alt={`${label} preview`} />
                  <label className="upload-control">
                    <span>{uploading === key ? "Uploading…" : "Choose replacement image"}</span>
                    <input type="file" accept="image/jpeg,image/png,image/webp" disabled={Boolean(uploading)} onChange={(event) => uploadImage(key, event.target.files?.[0])} />
                  </label>
                </article>
              ))}
            </div>
          )}

          {tab === "Page galleries" && (
            <>
              <div className="gallery-admin-nav" role="tablist" aria-label="Choose gallery page">
                {GALLERY_FIELDS.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={galleryPage === key}
                    className={galleryPage === key ? "active" : ""}
                    onClick={() => setGalleryPage(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="admin-gallery-hint">Add up to 10 photos to this page. JPG, PNG, or WebP; maximum 10 MB each. Add alt text for accessibility and an optional caption.</p>
              <div className="admin-card-grid gallery-admin-grid">
                {draft.galleries[galleryPage].map((image, index) => {
                  const uploadKey = `${galleryPage}-${index}`;
                  return (
                    <article className="admin-card image-admin-card" key={uploadKey}>
                      <h2>Photo {index + 1}</h2>
                      {image.src ? (
                        <img src={image.src} alt={image.alt || `Gallery photo ${index + 1} preview`} />
                      ) : (
                        <div className="gallery-upload-placeholder">Image slot {index + 1}</div>
                      )}
                      <label className="upload-control">
                        <span>{uploading === uploadKey ? "Uploading…" : image.src ? "Replace photo" : "Choose photo"}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          disabled={Boolean(uploading)}
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) uploadGalleryImage(galleryPage, index, file);
                            event.target.value = "";
                          }}
                        />
                      </label>
                      <label className="gallery-meta-label">Alt text
                        <input value={image.alt} maxLength={180} placeholder="Describe the photo" onChange={(event) => updateGalleryImage(galleryPage, index, "alt", event.target.value)} />
                      </label>
                      <label className="gallery-meta-label">Caption
                        <input value={image.caption} maxLength={100} placeholder="Optional caption" onChange={(event) => updateGalleryImage(galleryPage, index, "caption", event.target.value)} />
                      </label>
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {tab === "Page text" && (
            <div className="admin-card-grid copy-admin-grid">
              {COPY_FIELDS.map((field) => (
                <label className="admin-card" key={field.key}>
                  {field.label}
                  <textarea rows={3} value={draft.copy[field.key]} onChange={(event) => updateDraft("copy", field.key, event.target.value)} />
                </label>
              ))}
            </div>
          )}

          {tab === "Services" && (
            <div className="admin-card-grid copy-admin-grid">
              {SERVICES.map((service) => (
                <label className="admin-card" key={service.id}>
                  {service.title}
                  <textarea rows={3} value={draft.serviceDescriptions[service.id]} onChange={(event) => updateDraft("serviceDescriptions", service.id, event.target.value)} />
                  <span className="admin-hint">Service detail bullets can still be edited in data/services.js.</span>
                </label>
              ))}
            </div>
          )}

          {tab === "Contact details" && (
            <div className="admin-card-grid copy-admin-grid">
              <label className="admin-card">Contact email<input type="email" value={draft.contact.email} onChange={(event) => updateDraft("contact", "email", event.target.value)} /></label>
              <label className="admin-card">Phone number<input type="tel" value={draft.contact.phone} onChange={(event) => updateDraft("contact", "phone", event.target.value)} /></label>
              <label className="admin-card">Office location<input value={draft.contact.office} onChange={(event) => updateDraft("contact", "office", event.target.value)} /></label>
              <label className="admin-card">WhatsApp number<input type="tel" value={draft.contact.whatsapp} onChange={(event) => updateDraft("contact", "whatsapp", event.target.value)} /><span className="admin-hint">Include the country code, numbers only.</span></label>
            </div>
          )}

          {error && <p className="admin-message error" role="alert">{error}</p>}
          {notice && <p className="admin-message success" role="status">{notice}</p>}
          <div className="admin-save-row"><span>Changes are shared with all website visitors after saving.</span><button className="btn" type="submit" disabled={busy || Boolean(uploading)}>{busy ? "Saving…" : "Save and publish"}</button></div>
        </form>
      </div>
    </section>
  );
}
