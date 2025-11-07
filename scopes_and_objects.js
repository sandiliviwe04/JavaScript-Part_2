let globalCount = 0;

function demonstrateLocalScope() {
    let localCount = 10;
    console.log('Local Count:', localCount);
    console.log('Global Count:', globalCount);
}

function modifyVariables() {
    globalCount = 5;
    let localCount = 20;
    console.log('Modified Global Count:', globalCount);
    console.log('Local Cunt:', localCount);
}

function Student(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;

    this.displayInfo = function() {
        console.log(`Name: ${this.name}, Age: @{this.age}, Grade: ${this.grade}`);
    };
}

const student1 = new Student('Liviwe Sandi', 21, 'A');
const student2 = new Student('Aiden DAmon', 23, 'B');

student1.displayInfo();
student2.displayInfo();

const school = {
    name: 'Life Choices Academy',
    location: 'Imam Haron Road',
    students: [
        { name: 'Liviwe Sandi', age: 21, grade: 'A'},
        { name: 'Aiden DAmon', age: 23, grade: 'B'}
    ],
    displayInfo: function() {
        console.log(`School Name: ${this.name}`);
        console.log(`Location: ${this .location}`);
        console.log('Student:');
        this.students.forEach((student)=> {
            console.log(` -${student.name}, Age: ${student.age}, Grade:${student.grade}`);
        });
    }
};

school.displayInfo();

demonstrateLocalScope();
modifyVariables();
