"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_SITE_CONTENT } from "../data/siteContent";
import { getSupabase } from "../lib/supabase";

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    let active = true;
    supabase
      .from("site_content")
      .select("content")
      .eq("id", "main")
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          console.error("Unable to load shared site content:", error.message);
          setLoadError(error.message);
          return;
        }
        if (data?.content) {
          setContent({
            ...DEFAULT_SITE_CONTENT,
            ...data.content,
            images: { ...DEFAULT_SITE_CONTENT.images, ...data.content.images },
            galleries: Object.fromEntries(
              Object.entries(DEFAULT_SITE_CONTENT.galleries).map(([key, defaultGallery]) => [
                key,
                defaultGallery.map((defaultImage, index) => ({
                  ...defaultImage,
                  ...(data.content.galleries?.[key]?.[index] || {}),
                })),
              ]),
            ),
            copy: { ...DEFAULT_SITE_CONTENT.copy, ...data.content.copy },
            serviceDescriptions: {
              ...DEFAULT_SITE_CONTENT.serviceDescriptions,
              ...data.content.serviceDescriptions,
            },
            contact: { ...DEFAULT_SITE_CONTENT.contact, ...data.content.contact },
          });
        }
      })
      .catch((error) => {
        if (!active) return;
        console.error("Unable to connect to shared site content:", error);
        setLoadError(error.message || "Unable to connect to Supabase.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContentContext.Provider value={{ content, setContent, loadError }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const value = useContext(SiteContentContext);
  if (!value) throw new Error("useSiteContent must be used inside SiteContentProvider");
  return value;
}
