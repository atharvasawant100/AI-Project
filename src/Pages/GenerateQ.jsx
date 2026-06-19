import React, { useState } from 'react'

const GenerateQ = () => {
    const navigate = useNavigate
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

    const token = ""

    const changeInput = (e) => {
        setFormData({
            ...formData,
            [e.targert.name]: e.targert.value,
        })
    }
    
    return (
        <div>

        </div>
    )
}

export default GenerateQ
