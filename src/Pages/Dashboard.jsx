import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import StudentEvaluation from './StudentEvaluation'

const Dashboard = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        education: '',
        skills: '',
        experience: '',
        interviewType: ''
    })

    const [question, setQuestion] = useState([])
    const [answer, setAnswer] = useState([])
    const [loading, setLoading] = useState(false)
    const [currentIndex, setCurrentIndex] = useState("")
    const [finished, setFinished] = useState("")

    

    const changeInput = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const generatePrompt = async (e) => {
        e.preventDefault()

        const { name, education, skills, experience, interviewType } = formData

        const promptText = `Generate 10 coding + theory interview question for below candidate
name: ${name}
education: ${education}
skills: ${skills}
experience: ${experience}
Target Company Type: ${interviewType}
only give me numeric list of 10 question and add candidate name in between some questions`

        try {
            setLoading(true)

            const response = await axios.post(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: 'system', content: 'You Are an Interview generator' },
                        { role: 'user', content: promptText }
                    ],
                    temperature: 0.7,
                    max_tokens: 800
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
                    }
                }
            )

            const text = response.data.choices[0].message.content

            const fq = text.split("\n").filter(q => q.trim() !== "")

            const que = fq.map(q => ({
                question: q,
                answer: ""
            }))

            setQuestion(que)
            setAnswer(que)
            setCurrentIndex(0)
            setFinished(false)

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const handleAnswerChange = (e) => {
        const updatedAnswer = [...answer]
        updatedAnswer[currentIndex].answer = e.target.value
        setAnswer(updatedAnswer)
    }

    const handleNext = () => {
        if (currentIndex < question.length - 1) {
            setCurrentIndex(currentIndex + 1)
        } else {
            setFinished(true)
        }
    }

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Interview Generator</h1>

            {/* FORM */}
            <form onSubmit={generatePrompt} className="flex flex-col gap-3">
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={changeInput}
                    className="border p-2 rounded"
                />

                <input
                    type="text"
                    name="education"
                    placeholder="Education"
                    value={formData.education}
                    onChange={changeInput}
                    className="border p-2 rounded"
                />

                <input
                    type="text"
                    name="skills"
                    placeholder="Skills"
                    value={formData.skills}
                    onChange={changeInput}
                    className="border p-2 rounded"
                />

                <input
                    type="text"
                    name="experience"
                    placeholder="Experience"
                    value={formData.experience}
                    onChange={changeInput}
                    className="border p-2 rounded"
                />

                <input
                    type="text"
                    name="interviewType"
                    placeholder="Company Type (Startup / MNC)"
                    value={formData.interviewType}
                    onChange={changeInput}
                    className="border p-2 rounded"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded"
                >
                    {loading ? "Generating..." : "Generate Questions"}
                </button>
            </form>

            {question.length > 0 && (
                <div className="mt-4">
                    <h3>
                        Question {currentIndex + 1} of {question.length}
                    </h3>

                    <p>{question[currentIndex].question}</p>

                    <textarea
                        value={answer[currentIndex].answer}
                        onChange={handleAnswerChange}
                        className="border w-full p-2 mt-2"
                    />

                    <br />

                    <button
                        onClick={handleNext}
                        className="bg-green-500 text-white p-2 mt-2 rounded"
                    >
                        Next
                    </button>
                </div>
            )}

            {finished===true && <StudentEvaluation answer={answer}/>}
        </div>
    )
}

export default Dashboard