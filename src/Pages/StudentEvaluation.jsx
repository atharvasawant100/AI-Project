import axios from 'axios'
import React, { useState } from 'react'

const StudentEvaluation = ({ answer }) => {
    const [evaluation, setEvaluation] = useState("")

    const handleEvaluation = async () => {
        try {
            const prompt = `
            Evaluate the following candidates interview response
            Give feedback in an professional interviwer type 
            focus on:-
            Technical Skills
            Communication
            Problem solving skills 
            confidence

            also Provide
            Summary 
            Strength
            weakness
            rating out of 5
            things to improve
            final Result (Hire/Consider/Rejected)

            Interview Date:

            ${answer.map((item, i) => `
                Q${i + 1}: ${item.question},
                A${i + 1}:${item.answer}
                `
            ).join("\n")}
            `
            const response = await axios.post(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: 'system', content: 'You Are an Interview generator' },
                        { role: "user", content: prompt }
                    ],

                    temperature: 0.7,
                    max_tokens: 800
                },

                {
                    headers: {
                        "Content-Type": "application/json",
                        'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
                    }
                }


            );
            const text = response.data.choices[0].message.content
            setEvaluation(text)
        } catch (e) {
            console.log(e)
        }
    }
    return (
        <>
            <button onClick={handleEvaluation}>Eve</button>
            {
                evaluation && <div>
                    <p>{evaluation}</p>
                </div>
            }
        </>
    )
}

export default StudentEvaluation
