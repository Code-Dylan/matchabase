# ⚡ QUICK SETUP GUIDE

Follow these steps to get Matchabase running on your Mac:

---

## Step 1: Open Terminal

1. Open **Terminal** (Applications → Utilities → Terminal)
2. Type `cd ` (with a space after cd)
3. Drag the **matchabase** folder from Finder into Terminal
4. Press **Enter**

Your Terminal should show:
```
Dylan@macbookair matchabase %
```

---

## Step 2: Install Dependencies

Type this command:
```bash
npm install
```

Press **Enter** and wait 2-3 minutes.

You'll see lots of text, then eventually:
```
added 312 packages in 45s
```

---

## Step 3: Set Up Environment Variables

Type these commands one at a time:

```bash
cp .env.local.example .env.local
```

Then:

```bash
open .env.local
```

This opens a file in TextEdit. Replace these 3 lines with YOUR Supabase keys:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxxxx...
```

**Save the file** (⌘+S) and close it.

---

## Step 4: Start the Development Server

In Terminal, type:
```bash
npm run dev
```

You should see:
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000

✓ Ready in 2.3s
```

**Keep this Terminal window open!**

---

## Step 5: Open in Browser

1. Open **Safari** (or Chrome, Firefox)
2. In the address bar, type: `localhost:3000`
3. Press **Enter**

You should see a **green page** that says:
```
🍵 Matchabase
The Matcha Encyclopedia
```

---

## ✅ Success!

If you see the green page, everything is working! 🎉

Leave the Terminal window open (server needs to stay running).

---

## 🚨 Troubleshooting

**Problem: "command not found: npm"**
- Install Node.js from https://nodejs.org/
- Download the LTS version
- Close and reopen Terminal
- Try again

**Problem: "Port 3000 already in use"**
- Something else is using that port
- Instead run: `npm run dev -- -p 3001`
- Then open `localhost:3001` in browser

**Problem: Can't open localhost in browser**
- Make sure `npm run dev` is still running in Terminal
- Make sure you typed `localhost:3000` (no http://)
- Try http://localhost:3000 instead

---

## 📞 Next Steps

Once you see the green page, tell me:
**"Dev server is running!"**

And I'll give you Phase 2 with the real homepage! 🚀
