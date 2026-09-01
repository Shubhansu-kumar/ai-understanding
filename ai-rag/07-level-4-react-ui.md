# 🚀 07. Level 4: React UI

## 🎯 Goal
RAG System ko insaano ke use karne laayak banana. Hum React me ek Chat Interface banayenge jo seedha hamare Node.js BFF (Level 3) se baat karega.

- State Management for Chat History
- API Fetch Logic
- Loading aur Error states

---

# 🔑 Important Keywords (Pehle inhe samjho)

- **State (`useState`)**: React ki memory. Jo bhi chat me likha ja raha hai, usko React apni memory me save rakhta hai jab tak page refresh na ho.
- **Array of Objects**: Chat history hamesha ek list me hoti hai, jisme har item batata hai ki message kisne bheja (`user` ne ya `ai` ne) aur message kya tha.
- **Fetch API**: React ka tareeka Node.js (BFF) ko awaz lagane ka aur HTTP request bhejne ka.

---

# 🧱 One-Line Mental Model

`React sirf ek "Display Screen" aur "Keyboard" hai, dimaag hamesha backend (Node + Python) ke paas hi rehta hai.`

---

# ⚙️ Detailed Breakdown: Kya hai aur Kyun hai?

Ab hamara RAG engine ready hai, API ready hai. Hume bas ek WhatsApp/ChatGPT jaisi screen banani hai jahan input box aur chat history ho.

## 1. Chat History ka Data Structure

React me chat dikhane ke liye, hum ek Array banate hain. Ye Array state me stored hota hai.
Socho wo kuch aisi dikhti hai:

```javascript
[
  { sender: "user", text: "Apple me kya hota hai?" },
  { sender: "ai", text: "Apple me fiber aur Vitamin C hota hai." }
]
```
Jaise-jaise nayi baat hoti jayegi, hum is list me naye item jodte jayenge, aur React unhe UI par render karta jayega.

## 2. React Component Code (The Skeleton)

Yahan ek bohot hi simple React component hai jo ye poora flow handle karta hai. (Isme tailwind CSS ke classes maan ke chalo design ke liye).

```jsx
import { useState } from 'react';

export default function RagChatApp() {
  // 1. Memory / State Setup
  const [input, setInput] = useState(""); // Input box me kya type ho raha hai
  const [chatHistory, setChatHistory] = useState([]); // Poori chat ki list
  const [isLoading, setIsLoading] = useState(false); // Loading spinner ke liye

  // 2. Message Bhejne ka Logic
  const sendMessage = async () => {
    if (!input.trim()) return; // Khali message mat bhejo

    // A. Pehle user ka message history me add karo
    const newUserMessage = { sender: "user", text: "You: " + input };
    setChatHistory((prev) => [...prev, newUserMessage]);
    
    const questionToSend = input;
    setInput(""); // Input box khali kar do
    setIsLoading(true); // Loading chalu

    try {
      // B. Node.js (BFF) ko call lagao
      const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: questionToSend }),
      });

      const data = await response.json();

      // C. AI ka message History me add karo
      const newAiMessage = { sender: "ai", text: "AI: " + data.reply };
      setChatHistory((prev) => [...prev, newAiMessage]);

    } catch (error) {
      console.error("Error connecting to server", error);
      setChatHistory((prev) => [...prev, { sender: "ai", text: "❌ Oops, AI connection failed!" }]);
    } finally {
      setIsLoading(false); // Loading band
    }
  };

  // 3. UI Display (Render)
  return (
    <div className="chat-container">
      <h1>Mera RAG Assistant 🤖</h1>
      
      {/* Chat Messages Display Box */}
      <div className="chat-history">
        {chatHistory.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {isLoading && <p>🤖 AI is thinking...</p>}
      </div>

      {/* Input Box Area */}
      <div className="input-area">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Apna sawal poocho..."
        />
        <button onClick={sendMessage} disabled={isLoading}>
          Send
        </button>
      </div>
    </div>
  );
}
```

## 3. Flow ka Summary (Pure System ka Life-Cycle)

Tumhare type karne se aakhiri jawab dikhne tak ye pipeline chalti hai:

1. **React**: User types "Holiday policy kya hai?" -> React state me save.
2. **React**: User presses 'Send' -> `fetch()` request jati hai Node.js (Port 3000) ko.
3. **Node BFF**: Request receive karta hai -> Forward karta hai Python RAG (Port 8000) ko.
4. **Python RAG**: 
    - Sawal ka Embedding (DNA) nikalta hai.
    - Vector DB se closest document (Chunk) dhundhta hai.
    - Prompt banata hai: "Context: [Doc], Question: [Policy]".
    - LLM ko deta hai.
    - LLM ka jawab generate karke Node.js ko deta hai.
5. **Node BFF**: Jawab receive karke React ko JSON banakar bhejta hai.
6. **React**: JSON ko state `chatHistory` me dalta hai -> UI re-render hoti hai -> Jawab screen par dikh jata hai!

**Boom! 💥 Tumne ek complete, end-to-end RAG application samajh li hai!**

Ab AI ki hawa baazi nahi hogi. Ab tumhara AI tumhare diye gaye documents pe bharosemand (grounded) jawab dega!