export default function Content(props) {
    console.log("content props", props);
    return (
        <>
            <h3>Content component</h3>
            <p>Text value: {props.text}</p>
            <p>Vrednost broja: {props.number}</p>
        </>
        
    );
}