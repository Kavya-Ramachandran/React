import React from 'react'
import './profileCard.css'

const UserData = [
    {
        name: "Kavya",
        age: "23",
        city: "Namakkal",
        description: "Front-end developer",
        skills: ["Python", "Java", "MERN", "JavaScript", "HTML", "CSS"],
        online: true,
        profile: "images.jpg",
    },
    {
        name: "Arun",
        age: "28",
        city: "Chennai",
        description: "Back-end developer",
        skills: ["Node.js", "Express", "MongoDB", "Docker", "JavaScript"],
        online: false,
        profile: "images.jpg",
    },
    {
        name: "Sneha",
        age: "25",
        city: "Coimbatore",
        description: "Full-stack developer",
        skills: ["React", "Node.js", "MySQL", "HTML", "CSS", "Git"],
        online: true,
        profile: "images.jpg",
    },
    {
        name: "Rahul",
        age: "30",
        city: "Bangalore",
        description: "DevOps Engineer",
        skills: ["AWS", "Docker", "Kubernetes", "Linux", "Terraform"],
        online: false,
        profile: "images.jpg",
    },
    {
        name: "Priya",
        age: "22",
        city: "Madurai",
        description: "UI/UX Designer",
        skills: ["Figma", "Sketch", "Adobe XD", "HTML", "CSS"],
        online: true,
        profile: "images.jpg",
    },
    {
        name: "Vikram",
        age: "27",
        city: "Trichy",
        description: "Software Tester",
        skills: ["Selenium", "JUnit", "Postman", "Java", "Cypress"],
        online: false,
        profile: "images.jpg",
    },
    {
        name: "Divya",
        age: "26",
        city: "Hyderabad",
        description: "Data Scientist",
        skills: ["Python", "TensorFlow", "Pandas", "NumPy", "Scikit-learn"],
        online: true,
        profile: "images.jpg",
    },
    {
        name: "Karthik",
        age: "24",
        city: "Salem",
        description: "Mobile App Developer",
        skills: ["Flutter", "React Native", "Dart", "JavaScript"],
        online: true,
        profile: "images.jpg",
    },
    {
        name: "Meena",
        age: "29",
        city: "Mumbai",
        description: "Cloud Engineer",
        skills: ["Azure", "AWS", "GCP", "Terraform", "CI/CD"],
        online: false,
        profile: "images.jpg",
    },
    {
        name: "Ajay",
        age: "31",
        city: "Pune",
        description: "AI/ML Engineer",
        skills: ["Python", "Keras", "PyTorch", "Machine Learning", "Deep Learning"],
        online: true,
        profile: "images.jpg",
    }
];

function User({ user }) {
    const { online, name, age, city, description, profile,skills } = user;
    return <div className='card'>
        <span className={online ? "pro online" : "pro offline"} >
            {online ? "Online" : "Offline"}</span>
        <img src={profile} className="image" alt="Profile picture" />
        <h3>{name}</h3>
        <h3>{age}</h3>
        <h3>{city}</h3>
        <p>{description}</p>
        <div className='buttons'> <button> Message </button>
            <button> Following </button></div>

        <div className='Skill'>
            <h4>SKILLS</h4>
            <ul>

                {skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                )
                )}

            </ul>
        </div>
    </div>
}
const Profilecard = () => {
    return (
        <div className='list'>
            {
                UserData.map((user, index) => (
                    <User key={index} user={user} />
                ))
            }
        </div>
        //  <User name="Kavya" age="23" city="Namakkal" description="Front-end developer" skills={["Pyhton", "java","Mern","Javascript","HTML","CSS"]} online={true} profile="images.jpg"/>

    )
}

export default Profilecard

