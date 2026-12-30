# Quick Testing Guide - Love Haute Spaces Website Update

## 🚀 Fast Testing Checklist

### 1️⃣ Open the Website
- Double-click `index.html` to open in your browser
- Or right-click → Open with → Your preferred browser

---

### 2️⃣ WhatsApp Number Verification (5 Minutes)

**What to Check:** Every WhatsApp button should now go to **065 500 8576**

**Quick Test:**
1. ✅ Hero section → Click "Get a Quote on WhatsApp"
2. ✅ Products section → Test any product's "Enquire on WhatsApp" button
3. ✅ Custom Built-ins section → Test any built-in's "Enquire on WhatsApp" button
4. ✅ Contact section → Check displayed number is 065 500 8576
5. ✅ Contact section → Click "Chat With Us on WhatsApp"
6. ✅ Floating WhatsApp button (bottom right corner)
7. ✅ Footer → Check displayed number is 065 500 8576
8. ✅ Contact form → Fill it out and submit (should open WhatsApp to 065 500 8576)

**Expected Result:** Every WhatsApp link should open: `https://wa.me/27655008576`

---

### 3️⃣ Image Carousels (3 Minutes)

**Products Section - Test All 4 Carousels:**

1. **Headboards** (2 images)
   - Click left/right arrows
   - Click the dots
   - Swipe on mobile

2. **Ottomans** (3 images)
   - Click left/right arrows
   - Click the dots
   - Swipe on mobile

3. **Side Tables** (3 images)
   - Click left/right arrows
   - Click the dots
   - Swipe on mobile

4. **Chest of Drawers** (3 images)
   - Click left/right arrows
   - Click the dots
   - Swipe on mobile

**Custom Built-ins Section - Test 2 Carousels:**

5. **Wardrobes & Closets** (2 images)
   - Click left/right arrows
   - Click the dots
   - Swipe on mobile

6. **Bathroom Vanities** (2 images)
   - Click left/right arrows
   - Click the dots
   - Swipe on mobile

**Expected Result:** 
- Smooth transitions between images
- Dots update to show current image
- Mobile swipe works
- Click any carousel image → Opens in full-screen lightbox

---

### 4️⃣ Promotional Poster (1 Minute)

**What to Check:**
- Scroll to Products section
- Promotional poster should appear above the product cards
- Poster should be clear, readable, and not stretched

**Expected Result:** Poster displays prominently with rounded corners and shadow

---

### 5️⃣ Instagram Links (2 Minutes)

**What to Check:**
1. ✅ Scroll to Contact section → Find Instagram link
2. ✅ Scroll to Footer → Find Instagram link
3. ✅ Click Instagram link → Opens https://www.instagram.com/love.haute.spaces/ in new tab

**Expected Result:** Instagram appears alongside Email and TikTok

---

### 6️⃣ Project Gallery (2 Minutes)

**What to Check:**
1. ✅ Click "Gallery" in navigation menu
2. ✅ Click each filter button:
   - All Projects
   - Upholstered Furniture
   - Kitchens
   - Wardrobes
   - Bathroom Vanities
   - Custom Cabinets
3. ✅ Click any gallery image → Opens in full-screen lightbox

**Expected Result:** 
- New images appear in correct categories
- Filtering works smoothly
- All 17+ images display properly

---

### 7️⃣ Mobile Testing (3 Minutes)

**Desktop Browser Method:**
1. Press `F12` to open Developer Tools
2. Click the device toggle icon (phone/tablet icon)
3. Select "iPhone 12 Pro" or "iPad" from dropdown
4. Test all carousels with mouse drag (simulates swipe)
5. Test all buttons and links

**Mobile Device Method:**
1. Open website on your phone
2. Test carousel swipe gestures
3. Test all WhatsApp buttons
4. Check poster is visible and readable

**Expected Result:** Everything works smoothly on mobile

---

### 8️⃣ Visual Inspection (2 Minutes)

**What to Check:**
- ✅ All images load (no broken images)
- ✅ Website looks professional and elegant
- ✅ Colors match existing design (cream, beige, brown, gold)
- ✅ No layout issues or overlapping elements
- ✅ Text is readable everywhere

---

## ⚡ Common Issues & Quick Fixes

### Issue: Old WhatsApp number still showing
**Fix:** Hard refresh the page (Ctrl + F5 on Windows, Cmd + Shift + R on Mac)

### Issue: Carousel not working
**Fix:** 
1. Check browser console for errors (F12 → Console tab)
2. Ensure JavaScript is enabled
3. Try different browser

### Issue: Images not loading
**Fix:** 
1. Check image files are in `/images/` folder
2. Verify file names match exactly (case-sensitive)
3. Clear browser cache

### Issue: Mobile swipe not working
**Fix:** 
1. Ensure you're testing on actual mobile device or using DevTools device mode
2. Try swiping more deliberately (longer swipe gesture)

---

## ✅ Success Criteria

**Website is ready when:**
- [ ] All WhatsApp buttons go to 065 500 8576
- [ ] No references to old number (065 145 3814)
- [ ] All 6 carousels work smoothly
- [ ] Promotional poster displays correctly
- [ ] Instagram links work
- [ ] Gallery shows new images
- [ ] Mobile version works perfectly
- [ ] All images load without errors

---

## 🎉 Final Check

**Before going live, verify:**
1. Test on different browsers (Chrome, Firefox, Safari, Edge)
2. Test on actual mobile device
3. Test all WhatsApp links open correctly
4. Verify website loads in under 3 seconds
5. Check all images are sharp and clear

---

## 📱 Contact Information Now Shows

**WhatsApp:** 065 500 8576  
**Email:** sthandwa28@icloud.com  
**Instagram:** @love.haute.spaces  
**TikTok:** @love.haute.spaces

---

## 🚀 Ready to Deploy!

Once all tests pass, your website is ready to:
- Upload to hosting service
- Share with customers
- Use for marketing

**Total Testing Time:** Approximately 20 minutes

---

**Update Date:** December 30, 2026  
**Version:** 2.0 (Updated Contact Info + Image Carousels)
