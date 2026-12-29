const employees = [
    {
        id: 101,
        name: "Aarav Sharma",
        age: 25,
        department: "IT",
        salary: 65000,
        city: "Mumbai",
        experience: 3,
        isActive: true,
        skills: ["JavaScript", "React", "Node.js"]
    },
    {
        id: 102,
        name: "Priya Nair",
        age: 28,
        department: "Finance",
        salary: 85000,
        city: "Bangalore",
        experience: 5,
        isActive: true,
        skills: ["Excel", "Tally", "Power BI"]
    },
    {
        id: 103,
        name: "Rahul Verma",
        age: 23,
        department: "Marketing",
        salary: 35000,
        city: "Delhi",
        experience: 1,
        isActive: false,
        skills: ["SEO", "Google Ads", "Canva"]
    },
    {
        id: 104,
        name: "Sneha Patel",
        age: 30,
        department: "HR",
        salary: 75000,
        city: "Mumbai",
        experience: 7,
        isActive: true,
        skills: ["Recruitment", "Payroll", "Excel"]
    },
    {
        id: 105,
        name: "Vishnu Radhakrishnan",
        age: 22,
        department: "IT",
        salary: 95000,
        city: "Mumbai",
        experience: 2,
        isActive: true,
        skills: ["JavaScript", "Next.js", "AI", "PostgreSQL"]
    },
    {
        id: 106,
        name: "Arjun Menon",
        age: 32,
        department: "Sales",
        salary: 120000,
        city: "Kochi",
        experience: 9,
        isActive: true,
        skills: ["Negotiation", "CRM", "Sales"]
    },
    {
        id: 107,
        name: "Ananya Singh",
        age: 26,
        department: "IT",
        salary: 72000,
        city: "Pune",
        experience: 4,
        isActive: true,
        skills: ["Python", "Django", "SQL"]
    },
    {
        id: 108,
        name: "Rohan Gupta",
        age: 29,
        department: "Finance",
        salary: 90000,
        city: "Delhi",
        experience: 6,
        isActive: false,
        skills: ["Taxation", "Accounting", "Excel"]
    },
    {
        id: 109,
        name: "Meera Iyer",
        age: 24,
        department: "Marketing",
        salary: 45000,
        city: "Chennai",
        experience: 2,
        isActive: true,
        skills: ["Content Writing", "SEO", "Analytics"]
    },
    {
        id: 110,
        name: "Aditya Joshi",
        age: 35,
        department: "Management",
        salary: 180000,
        city: "Mumbai",
        experience: 12,
        isActive: true,
        skills: ["Leadership", "Strategy", "Finance"]
    },
    {
        id: 111,
        name: "Kavya Pillai",
        age: 27,
        department: "HR",
        salary: 55000,
        city: "Kochi",
        experience: 4,
        isActive: true,
        skills: ["Recruitment", "Communication", "Payroll"]
    },
    {
        id: 112,
        name: "Mohammed Sameer",
        age: 31,
        department: "IT",
        salary: 135000,
        city: "Bangalore",
        experience: 8,
        isActive: true,
        skills: ["JavaScript", "AWS", "Docker", "Node.js"]
    },
    {
        id: 113,
        name: "Neha Kapoor",
        age: 24,
        department: "Sales",
        salary: 40000,
        city: "Delhi",
        experience: 2,
        isActive: false,
        skills: ["CRM", "Communication", "Lead Generation"]
    },
    {
        id: 114,
        name: "Vikram Desai",
        age: 33,
        department: "Finance",
        salary: 150000,
        city: "Pune",
        experience: 10,
        isActive: true,
        skills: ["Financial Modelling", "Excel", "Power BI"]
    },
    {
        id: 115,
        name: "Aisha Khan",
        age: 26,
        department: "Marketing",
        salary: 60000,
        city: "Mumbai",
        experience: 3,
        isActive: true,
        skills: ["Meta Ads", "Google Ads", "Analytics"]
    },
    {
        id: 116,
        name: "Karan Malhotra",
        age: 28,
        department: "IT",
        salary: 110000,
        city: "Hyderabad",
        experience: 5,
        isActive: true,
        skills: ["Java", "Spring Boot", "PostgreSQL"]
    },
    {
        id: 117,
        name: "Divya Krishnan",
        age: 23,
        department: "HR",
        salary: 32000,
        city: "Chennai",
        experience: 1,
        isActive: true,
        skills: ["Excel", "Communication", "Recruitment"]
    },
    {
        id: 118,
        name: "Sahil Mehta",
        age: 30,
        department: "Sales",
        salary: 98000,
        city: "Mumbai",
        experience: 7,
        isActive: false,
        skills: ["Sales", "Negotiation", "CRM"]
    },
    {
        id: 119,
        name: "Harsh Shah",
        age: 27,
        department: "IT",
        salary: 88000,
        city: "Pune",
        experience: 4,
        isActive: true,
        skills: ["JavaScript", "React", "MongoDB"]
    },
    {
        id: 120,
        name: "Lakshmi Nair",
        age: 38,
        department: "Management",
        salary: 250000,
        city: "Bangalore",
        experience: 15,
        isActive: true,
        skills: ["Leadership", "Operations", "Strategy"]
    }
]
let userEmp = employees.filter( (emp) => emp.department == "Management")
userEmp = employees.filter( (emp) => {
    return emp.age >30 &&  emp.department == "Management"
})
console.log(userEmp)