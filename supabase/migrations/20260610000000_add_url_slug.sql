-- Migration to add url_slug for public invite pages
2: 
3: ALTER TABLE public.wedding_details 
4: ADD COLUMN url_slug TEXT UNIQUE;
5: 
6: -- Create an index for faster lookups since this will be queried on every page load
7: CREATE INDEX idx_wedding_details_url_slug ON public.wedding_details(url_slug);
8: 
