export default function Header(props) {

    console.log("props ", props);

    return (
        <>
            <h3>Header component</h3>
            <p>Title value: {props.title}</p>
        </>
    );
} 

// function sum(a, b) {
//     return a + b;
// }

// sum(10, 20); //30
// sum(5, 10); //15

// Jedna komponenta je jedan fajl