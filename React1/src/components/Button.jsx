export default function Button(props) {
    return (
        <>
        <input type="button" 
        value={props.label}
        onClick={props.handleClick} 
        className={props.className}
        disabled={props.disabled}/>
       </>
    );
}