export default function NewButton(props) {
const handleClick = () => {
    console.log("handleClick");
    // props.handleState("Text from NewButton component"); // => 1. nacin: poziv metode handleUpdateState() 
    props.handleState("Text from NewButton component"); // => 3. nacin: poziv set metode setData(neki string)
    // setData("neki string");
};

    return (
        <div>
            <input type="button" value="Update state"
            onClick={handleClick} />
            <h3>State value: {props.title} </h3>
        </div>
    );
}