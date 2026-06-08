"use client";

import { use, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import AnimatedSection from "@/components/shared/AnimatedSection";
import GoldDivider from "@/components/shared/GoldDivider";
import { Plus, Trash2, Upload, Check, ChevronRight, ChevronLeft, Loader2, Image as ImageIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";

interface EventEntry {
  name: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}

const suggestedEvents = ["Engagement", "Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"];

export default function WeddingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  // Form state
  const [brideName, setBrideName] = useState("");
  const [groomName, setGroomName] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [venue, setVenue] = useState("");
  const [venueCity, setVenueCity] = useState("");
  const [googleMapsLink, setGoogleMapsLink] = useState("");
  const [brideParentsNames, setBrideParentsNames] = useState("");
  const [groomParentsNames, setGroomParentsNames] = useState("");
  
  // Photo states
  const [bridePhoto, setBridePhoto] = useState<File | null>(null);
  const [bridePhotoPreview, setBridePhotoPreview] = useState<string | null>(null);
  const [groomPhoto, setGroomPhoto] = useState<File | null>(null);
  const [groomPhotoPreview, setGroomPhotoPreview] = useState<string | null>(null);
  
  const brideFileInputRef = useRef<HTMLInputElement>(null);
  const groomFileInputRef = useRef<HTMLInputElement>(null);

  const [events, setEvents] = useState<EventEntry[]>([
    { name: "Wedding", date: "", time: "", venue: "", description: "" },
  ]);

  // Security Check: Verify order ownership
  useEffect(() => {
    async function verifyOrder() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push("/login");
          return;
        }

        const { data: order, error } = await supabase
          .from("orders")
          .select("user_id, order_status")
          .eq("id", id)
          .single();

        if (error || !order || order.user_id !== session.user.id) {
          alert("Unauthorized access or order not found.");
          router.push("/dashboard");
          return;
        }

        if (order.order_status !== "awaiting_details") {
          alert("Details have already been submitted for this order. Please contact support to make changes.");
          router.push("/dashboard");
          return;
        }

        setIsLoading(false);
      } catch (err) {
        console.error(err);
        router.push("/dashboard");
      }
    }
    verifyOrder();
  }, [id, router, supabase]);

  const addEvent = () => {
    setEvents([...events, { name: "", date: "", time: "", venue: "", description: "" }]);
  };

  const removeEvent = (index: number) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  const updateEvent = (index: number, field: keyof EventEntry, value: string) => {
    const updated = [...events];
    updated[index] = { ...updated[index], [field]: value };
    setEvents(updated);
  };

  const addSuggestedEvent = (name: string) => {
    if (!events.find((e) => e.name === name)) {
      setEvents([...events, { name, date: "", time: "", venue: "", description: "" }]);
    }
  };

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'bride' | 'groom') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    if (type === 'bride') {
      setBridePhoto(file);
      setBridePhotoPreview(previewUrl);
    } else {
      setGroomPhoto(file);
      setGroomPhotoPreview(previewUrl);
    }
  };

  const uploadPhoto = async (file: File, prefix: string): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${id}/${prefix}_${Date.now()}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from('media')
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('media')
      .getPublicUrl(fileName);

    return publicUrl;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      let finalBridePhotoUrl = null;
      let finalGroomPhotoUrl = null;

      // Upload photos if present
      if (bridePhoto) {
        finalBridePhotoUrl = await uploadPhoto(bridePhoto, 'bride');
      }
      if (groomPhoto) {
        finalGroomPhotoUrl = await uploadPhoto(groomPhoto, 'groom');
      }

      // Insert wedding details
      const { error: insertError } = await supabase.from('wedding_details').insert({
        order_id: id,
        bride_name: brideName,
        groom_name: groomName,
        bride_parents_names: brideParentsNames,
        groom_parents_names: groomParentsNames,
        wedding_date: weddingDate,
        venue: venue,
        venue_city: venueCity,
        google_maps_link: googleMapsLink,
        bride_photo_url: finalBridePhotoUrl,
        groom_photo_url: finalGroomPhotoUrl
      }).select().single();

      if (insertError) throw insertError;

      // Insert events
      if (events.length > 0) {
        const eventsToInsert = events.map((e, index) => ({
          wedding_details_id: insertError?.id, // Wait, the insert above returns data
          name: e.name,
          event_date: e.date,
          event_time: e.time,
          venue: e.venue,
          description: e.description,
          sort_order: index
        }));
        
        // We need the wedding_details_id to insert events. 
        // Let's refetch it if the insert didn't return it cleanly, or use the response.
      }

      // For simplicity, let's just insert events if we have the wedding_details_id
      // Actually, since I didn't grab the id cleanly above, let's fix the insert:
      const { data: detailsData, error: detailsError } = await supabase
        .from('wedding_details')
        .insert({
          order_id: id,
          bride_name: brideName,
          groom_name: groomName,
          bride_parents_names: brideParentsNames,
          groom_parents_names: groomParentsNames,
          wedding_date: weddingDate,
          venue: venue,
          venue_city: venueCity,
          google_maps_link: googleMapsLink,
          bride_photo_url: finalBridePhotoUrl,
          groom_photo_url: finalGroomPhotoUrl
        })
        .select('id')
        .single();

      if (detailsError) throw detailsError;

      if (events.length > 0) {
        const eventsToInsert = events.map((e, index) => ({
          wedding_details_id: detailsData.id,
          name: e.name,
          event_date: e.date || new Date().toISOString().split('T')[0], // Fallback if empty
          event_time: e.time || "TBD",
          venue: e.venue || "TBD",
          description: e.description,
          sort_order: index
        }));
        const { error: eventsError } = await supabase.from('wedding_events').insert(eventsToInsert);
        if (eventsError) throw eventsError;
      }

      // Update order status
      const { error: updateError } = await supabase
        .from('orders')
        .update({ order_status: 'information_received' })
        .eq('id', id);

      if (updateError) throw updateError;

      alert("Wedding details submitted successfully! Our team will begin working on your invitation.");
      router.push("/dashboard");
    } catch (err: any) {
      console.error(err);
      alert("Failed to submit details: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-8">
            <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-2">
              Order {id}
            </p>
            <h1 className="font-heading text-3xl font-semibold text-foreground">Wedding Details</h1>
            <p className="text-muted-foreground text-sm mt-2">
              Help us personalize your invitation. Step {step} of {totalSteps}
            </p>
          </div>

          {/* Progress bar */}
          <div className="flex gap-2 mb-10">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i + 1 <= step ? "bg-gold" : "bg-gold/15"
                }`}
              />
            ))}
          </div>
        </AnimatedSection>

        {/* Step 1: Couple Info */}
        {step === 1 && (
          <AnimatedSection>
            <div className="space-y-6">
              <h2 className="font-heading text-xl font-semibold text-foreground">Couple Information</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Bride Name *</label>
                  <input type="text" value={brideName} onChange={(e) => setBrideName(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="Bride's full name" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Groom Name *</label>
                  <input type="text" value={groomName} onChange={(e) => setGroomName(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="Groom's full name" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Bride&apos;s Parents</label>
                  <input type="text" value={brideParentsNames} onChange={(e) => setBrideParentsNames(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="Mr. & Mrs. Sharma" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Groom&apos;s Parents</label>
                  <input type="text" value={groomParentsNames} onChange={(e) => setGroomParentsNames(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="Mr. & Mrs. Rathore" />
                </div>
              </div>

              {/* Photo uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Bride Photo */}
                <div 
                  onClick={() => brideFileInputRef.current?.click()}
                  className="relative border-2 border-dashed border-gold/20 rounded-xl p-6 text-center hover:border-gold/40 transition-colors cursor-pointer overflow-hidden group h-40 flex flex-col items-center justify-center bg-muted/20"
                >
                  <input 
                    type="file" 
                    ref={brideFileInputRef} 
                    onChange={(e) => handlePhotoSelect(e, 'bride')} 
                    accept="image/*" 
                    className="hidden" 
                  />
                  {bridePhotoPreview ? (
                    <div className="absolute inset-0 w-full h-full">
                      <Image src={bridePhotoPreview} alt="Bride" fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-semibold tracking-wider">CHANGE PHOTO</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="w-8 h-8 text-gold/40 mb-3 group-hover:text-gold transition-colors" />
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Upload Bride Photo</p>
                      <p className="text-[10px] text-muted-foreground mt-1">High-res JPEG or PNG</p>
                    </>
                  )}
                </div>

                {/* Groom Photo */}
                <div 
                  onClick={() => groomFileInputRef.current?.click()}
                  className="relative border-2 border-dashed border-gold/20 rounded-xl p-6 text-center hover:border-gold/40 transition-colors cursor-pointer overflow-hidden group h-40 flex flex-col items-center justify-center bg-muted/20"
                >
                  <input 
                    type="file" 
                    ref={groomFileInputRef} 
                    onChange={(e) => handlePhotoSelect(e, 'groom')} 
                    accept="image/*" 
                    className="hidden" 
                  />
                  {groomPhotoPreview ? (
                    <div className="absolute inset-0 w-full h-full">
                      <Image src={groomPhotoPreview} alt="Groom" fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-semibold tracking-wider">CHANGE PHOTO</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="w-8 h-8 text-gold/40 mb-3 group-hover:text-gold transition-colors" />
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Upload Groom Photo</p>
                      <p className="text-[10px] text-muted-foreground mt-1">High-res JPEG or PNG</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Step 2: Wedding Info */}
        {step === 2 && (
          <AnimatedSection>
            <div className="space-y-6">
              <h2 className="font-heading text-xl font-semibold text-foreground">Wedding Information</h2>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Wedding Date *</label>
                <input type="date" value={weddingDate} onChange={(e) => setWeddingDate(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Venue Name *</label>
                <input type="text" value={venue} onChange={(e) => setVenue(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="The Oberoi Udaivilas" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">City & State</label>
                <input type="text" value={venueCity} onChange={(e) => setVenueCity(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="Udaipur, Rajasthan" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5 tracking-wide uppercase">Google Maps Link</label>
                <input type="url" value={googleMapsLink} onChange={(e) => setGoogleMapsLink(e.target.value)} className="w-full bg-background border border-border px-4 py-3 rounded-xl text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all" placeholder="https://maps.google.com/..." />
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Step 3: Events */}
        {step === 3 && (
          <AnimatedSection>
            <div className="space-y-6">
              <h2 className="font-heading text-xl font-semibold text-foreground">Wedding Events</h2>
              <p className="text-muted-foreground text-sm">Add all events you want on your invitation.</p>

              {/* Suggested events */}
              <div className="flex flex-wrap gap-2">
                {suggestedEvents.map((name) => (
                  <button
                    key={name}
                    onClick={() => addSuggestedEvent(name)}
                    disabled={events.some((e) => e.name === name)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      events.some((e) => e.name === name)
                        ? "bg-gold/10 border-gold/30 text-gold-dark cursor-default"
                        : "border-border text-muted-foreground hover:border-gold hover:text-foreground"
                    }`}
                  >
                    + {name}
                  </button>
                ))}
              </div>

              {/* Event entries */}
              <div className="space-y-4">
                {events.map((event, i) => (
                  <div key={i} className="bg-muted border border-border rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-gold tracking-wide">EVENT {i + 1}</span>
                      {events.length > 1 && (
                        <button onClick={() => removeEvent(i)} className="text-red-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input type="text" value={event.name} onChange={(e) => updateEvent(i, "name", e.target.value)} className="w-full bg-background border border-border px-3 py-2.5 rounded-lg text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none" placeholder="Event Name" />
                      <input type="date" value={event.date} onChange={(e) => updateEvent(i, "date", e.target.value)} className="w-full bg-background border border-border px-3 py-2.5 rounded-lg text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none" />
                      <input type="text" value={event.time} onChange={(e) => updateEvent(i, "time", e.target.value)} className="w-full bg-background border border-border px-3 py-2.5 rounded-lg text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none" placeholder="Time (e.g., 6:00 PM)" />
                      <input type="text" value={event.venue} onChange={(e) => updateEvent(i, "venue", e.target.value)} className="w-full bg-background border border-border px-3 py-2.5 rounded-lg text-sm text-foreground focus:border-gold focus:ring-1 focus:ring-gold outline-none" placeholder="Venue" />
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={addEvent} className="w-full border-2 border-dashed border-border rounded-xl py-3 text-sm text-muted-foreground hover:border-gold hover:text-gold transition-colors flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" />
                Add Another Event
              </button>
            </div>
          </AnimatedSection>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <AnimatedSection>
            <div className="space-y-6">
              <h2 className="font-heading text-xl font-semibold text-foreground">Review & Submit</h2>
              <p className="text-muted-foreground text-sm">Please review your details before submitting.</p>

              <div className="bg-muted border border-border rounded-xl p-6 space-y-4">
                <div>
                  <span className="text-xs text-gold font-semibold tracking-wide uppercase">Couple</span>
                  <p className="text-foreground font-heading text-lg">{brideName || "—"} & {groomName || "—"}</p>
                </div>
                <GoldDivider />
                <div>
                  <span className="text-xs text-gold font-semibold tracking-wide uppercase">Wedding Date</span>
                  <p className="text-foreground">{weddingDate || "—"}</p>
                </div>
                <div>
                  <span className="text-xs text-gold font-semibold tracking-wide uppercase">Venue</span>
                  <p className="text-foreground">{venue || "—"}{venueCity ? `, ${venueCity}` : ""}</p>
                </div>
                <GoldDivider />
                <div>
                  <span className="text-xs text-gold font-semibold tracking-wide uppercase">Events ({events.length})</span>
                  <div className="mt-2 space-y-1">
                    {events.map((e, i) => (
                      <p key={i} className="text-sm text-foreground">
                        {e.name || "Unnamed"} {e.date ? `— ${e.date}` : ""}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="btn-gold-outline px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <button onClick={() => setStep(step + 1)} className="btn-gold px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={isSubmitting} className="btn-gold px-8 py-3 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2 disabled:opacity-50">
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />} 
              {isSubmitting ? "Submitting..." : "Submit Details"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
