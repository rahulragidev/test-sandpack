import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { prompt } = await request.json();

        // TODO: In a production app, you would call an LLM API here (e.g., OpenAI, Anthropic)
        // const completion = await openai.chat.completions.create({ ... });

        // For now, we simulate code generation based on keywords in the prompt
        let code = '';

        if (prompt.toLowerCase().includes('counter')) {
            code = `import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '20px' }}>
      <h1>Counter App</h1>
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>
        {count}
      </div>
      <button 
        onClick={() => setCount(count + 1)}
        style={{
          padding: '10px 20px',
          fontSize: '1rem',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Increment
      </button>
    </div>
  );
}`;
        } else if (prompt.toLowerCase().includes('todo')) {
            code = `import React, { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input]);
      setInput('');
    }
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h1>Todo List</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
          placeholder="Add a todo"
        />
        <button onClick={addTodo} style={{ padding: '8px 16px' }}>Add</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo, i) => (
          <li key={i} style={{ padding: '8px', borderBottom: '1px solid #eee' }}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}`;
        } else {
            code = `import React from 'react';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '20px' }}>
      <h1>Generated App</h1>
      <p>You requested: "${prompt}"</p>
      <p>Edit this code to start building!</p>
    </div>
  );
}`;
        }

        return NextResponse.json({
            files: {
                '/App.js': code
            }
        });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to generate code' },
            { status: 500 }
        );
    }
}

