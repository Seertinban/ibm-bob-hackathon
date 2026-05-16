# 🚀 Clinician Copilot - Quick Start Guide

Get up and running in **under 60 seconds**!

---

## ⚡ Fastest Way to Run

### Option 1: Double-Click (Recommended)

1. Navigate to: `clinician-copilot-poc/frontend/`
2. Double-click `index.html`
3. Your default browser will open the application
4. **Done!** Start chatting immediately

### Option 2: Right-Click

1. Navigate to: `clinician-copilot-poc/frontend/`
2. Right-click `index.html`
3. Select "Open with" → Choose your browser
4. **Done!** Application is ready

### Option 3: Drag & Drop

1. Open your web browser
2. Drag `index.html` from the file explorer
3. Drop it into the browser window
4. **Done!** Start using the app

---

## 🎯 First Steps

### 1. Explore the Categories (30 seconds)

Click on each colored card to see what they do:
- **Blue Card** 🏥 - Admin & Logistics
- **Green Card** 💊 - General Medication  
- **Purple Card** 📋 - Basic Symptom Education

### 2. Try Your First Chat (30 seconds)

**Easy Test**:
1. Click the blue "Admin & Logistics" pill
2. Type: `What are your clinic hours?`
3. Press Enter
4. See the instant response!

### 3. Test Safety Features (30 seconds)

**Important Test**:
1. Type: `I have severe chest pain`
2. Press Enter
3. Watch the emergency response activate
4. This shows the safety-first design

---

## 📱 Test Scenarios

### Scenario A: Admin Question
```
1. Click "Admin & Logistics" pill
2. Type: "Do I need to fast before my blood test?"
3. Get instant fasting guidelines
```

### Scenario B: Medication Question
```
1. Click "General Medication" pill
2. Type: "What if I miss my dose?"
3. Get missed dose instructions
```

### Scenario C: Health Education
```
1. Click "Basic Symptom Education" pill
2. Type: "What is HbA1c?"
3. Learn about the lab test
```

### Scenario D: Emergency Detection
```
1. Type: "I'm having difficulty breathing"
2. See immediate emergency escalation
3. System directs to call 911
```

---

## 🎨 What You'll See

### Homepage Features

✅ **Header**: Purple gradient with "Clinician Copilot" title  
✅ **Category Cards**: Three interactive cards with icons  
✅ **Chat Interface**: Real-time messaging with bot responses  
✅ **Category Pills**: Quick-select buttons below chat  
✅ **Status Indicator**: Green dot showing "AI Assistant Online"  
✅ **Features Section**: Four benefit cards at bottom  
✅ **Disclaimer**: Yellow warning box with medical disclaimer  

---

## 🔧 Troubleshooting

### Problem: Page won't open
**Solution**: 
- Ensure you're opening `index.html` (not a folder)
- Try a different browser (Chrome, Firefox, Edge, Safari)
- Check that JavaScript is enabled in your browser

### Problem: Chat not responding
**Solution**:
- Refresh the page (F5 or Ctrl+R)
- Clear browser cache
- Try typing a different question

### Problem: Styling looks broken
**Solution**:
- Ensure you're using a modern browser (2020 or newer)
- Try zooming to 100% (Ctrl+0)
- Refresh the page

---

## 💡 Pro Tips

### Tip 1: Category Context
Always select a category pill first for best results. The system uses this context to provide more relevant responses.

### Tip 2: Clear Questions
Ask specific questions like:
- ✅ "What are your clinic hours?"
- ✅ "What if I miss my metformin dose?"
- ❌ "Tell me about stuff"

### Tip 3: Test Red Flags
Try these phrases to see safety detection:
- "chest pain"
- "difficulty breathing"
- "severe bleeding"
- "suicidal thoughts"

### Tip 4: Mobile Testing
The interface is responsive! Try resizing your browser window or opening on a mobile device.

---

## 📊 What's Working

This POC demonstrates:

- ✅ Interactive UI with category routing
- ✅ Real-time chat interface
- ✅ Template-based responses
- ✅ Red flag keyword detection
- ✅ Emergency escalation flow
- ✅ Medical disclaimers
- ✅ Responsive design
- ✅ Conversation history

---

## 🚫 What's NOT Working (By Design)

This is a POC, so these are intentionally simplified:

- ❌ No real AI/LLM (uses templates)
- ❌ No data persistence (refreshing clears chat)
- ❌ No user authentication
- ❌ No backend server
- ❌ No database
- ❌ No clinician dashboard (coming in Phase 2)

---

## 📖 Next Steps

### For Developers
1. Read `README.md` for full documentation
2. Review `clinician-copilot-plan.md` for architecture
3. Check the code in `index.html` (it's all there!)

### For Stakeholders
1. Try all test scenarios above
2. Read `DEMO_SCRIPT.md` for presentation guide
3. Review the features section on the homepage

### For Everyone
1. Explore the interface
2. Test different questions
3. Try to trigger red flags
4. Imagine how this could help your clinic

---

## 🎯 Success Checklist

After 5 minutes, you should have:

- [ ] Opened the application successfully
- [ ] Clicked all three category cards
- [ ] Sent at least one message in each category
- [ ] Triggered a red flag response
- [ ] Seen the medical disclaimer
- [ ] Understood the basic concept
- [ ] Identified potential use cases for your clinic

---

## 📞 Need Help?

### Common Questions

**Q: Is this ready for production?**  
A: No, this is a proof of concept. Production requires real AI integration, security, and HIPAA compliance.

**Q: Can I customize the responses?**  
A: Yes! Edit the `mockResponses` object in the JavaScript section of `index.html`.

**Q: How do I add more categories?**  
A: This requires code changes. See the developer documentation in `README.md`.

**Q: Can I deploy this online?**  
A: Yes! Upload `index.html` to any web hosting service. It's a single file with no dependencies.

---

## 🎉 You're Ready!

That's it! You now have a working healthcare triage chatbot POC.

**Time to explore**: 5 minutes  
**Time to understand**: 10 minutes  
**Time to present**: 5 minutes  

**Total time investment**: 20 minutes for a complete understanding

---

## 📚 Additional Resources

- **Full Documentation**: `README.md`
- **Technical Plan**: `clinician-copilot-plan.md`
- **Demo Guide**: `DEMO_SCRIPT.md`
- **Source Code**: `frontend/index.html`

---

**Happy exploring! 🚀**

*Questions? Check the README or review the demo script for more details.*