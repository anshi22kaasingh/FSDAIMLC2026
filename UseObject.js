const employee={
    emId:2,
    name:'Anshi',
    designation:'java developer',
    techStack:[{
        lang:"java",
        server:"Apache Tomcat",
        database:"mongodb"

    },
    {lang:"java",
        server:"Apache Tomcat",
        database:"mongodb"
    },
    {
        lang:"java",
        server:"Apache Tomcat",
        database:"mongodb"
    }
]
}
console.log(employee.techStack[0].server)