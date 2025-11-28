# Chatbot Troubleshooting Guide

## Current Issues Found & Fixed

### 1. **MongoDB Atlas IP Whitelist Blocking** ❌
**Problem**: The chatbot server cannot connect to MongoDB Atlas because the current IP address is not whitelisted.

**Error**: 
```
MongoDB connection error: Could not connect to any servers in your MongoDB Atlas cluster
```

**Solution**:
1. Go to your MongoDB Atlas cluster: https://cloud.mongodb.com
2. Navigate to **Network Access** → **IP Whitelist**
3. Add your current IP address (or use `0.0.0.0/0` for development only)
4. Wait 1-2 minutes for the change to propagate
5. Restart the server

**Alternative for Local Development**:
- Update `mpr_chatbot/.env`:
  ```
  MONGODB_URI=mongodb://localhost:27017/college-admission-chatbot
  ```
- Ensure MongoDB is running locally

---

### 2. **Missing Cerebras API Key Validation** ⚠️
**Problem**: No early validation that the API key is set before attempting to use it.

**Fixed by**: Added explicit checks in:
- `mpr_chatbot/services/aiService.js`: Constructor now warns if API key is missing
- `mpr_chatbot/server.js`: Server startup now logs warning if API key is not set

**Status**: ✅ Fixed

---

### 3. **Poor Error Messages for API Calls** 📝
**Problem**: Generic error messages don't help identify why API calls fail (network, auth, timeout, etc.).

**Fixed by**: 
- Added timeout configuration (30s) to Cerebras API calls
- Improved error messages to include specific API error details
- Server now logs helpful debugging hints for Atlas connection issues

**Status**: ✅ Fixed

---

## Setup Checklist for Chatbot

- [ ] MongoDB connection configured (Atlas or local)
  - [ ] If Atlas: IP address whitelisted
  - [ ] If Local: MongoDB service running on port 27017
- [ ] `mpr_chatbot/.env` has valid `MONGODB_URI`
- [ ] `mpr_chatbot/.env` has valid `CEREBRAS_API_KEY`
- [ ] `mpr_chatbot/.env` has valid `CEREBRAS_MODEL` (default: `llama-4-scout-17b-16e-instruct`)
- [ ] `mpr_chatbot` dependencies installed: `npm install` or `pnpm install`
- [ ] Frontend can reach backend: Check `CLIENT_URL` in `.env` (default: `http://localhost:3000`)

---

## Running the Chatbot

### Backend Server
```bash
cd mpr_chatbot
npm start
# or
pnpm start
```

Expected output:
```
✅ MongoDB connected successfully
Server running on port 5000
```

### Frontend (if using separate React client)
```bash
cd mpr_chatbot/client
npm start
# or
pnpm dev
```

---

## Common Errors & Solutions

### Error: "Could not connect to any servers in your MongoDB Atlas cluster"
- **Cause**: IP not whitelisted in Atlas
- **Fix**: Add your IP to Atlas → Network Access → IP Whitelist

### Error: "ECONNREFUSED" on localhost:27017
- **Cause**: Local MongoDB not running
- **Fix**: Start MongoDB service:
  ```bash
  # Windows
  net start MongoDB
  
  # macOS/Linux
  mongod
  ```

### Error: "Cerebras API key is not configured"
- **Cause**: `CEREBRAS_API_KEY` not set in `.env`
- **Fix**: Add valid key to `mpr_chatbot/.env`

### Error: "Failed to generate AI response from Cerebras API"
- **Cause**: Invalid API key, quota exceeded, or network error
- **Fix**: 
  - Verify API key is valid
  - Check Cerebras API status/quota
  - Verify network connectivity

---

## Testing the API

```bash
# Create a conversation
curl -X POST http://localhost:5000/api/chat/conversations \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Conversation"}'

# Get conversations
curl http://localhost:5000/api/chat/conversations

# Send a message (replace CONV_ID with actual ID)
curl -X POST http://localhost:5000/api/chat/conversations/CONV_ID/messages \
  -H "Content-Type: application/json" \
  -d '{"content":"What are the best colleges for engineering?"}'
```

---

## Recent Improvements

✅ Better error logging in `aiService.js`
✅ Better error logging in `server.js`
✅ Added timeout handling for Cerebras API calls
✅ Added API key presence checks at startup
✅ Helpful debugging messages for MongoDB Atlas issues
