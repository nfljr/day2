function UseCard(props){
    return (
        <div>
            <h3>{props.name}</h3>
            <p>{props.role}</p>
            <p>{props.level}</p>
        </div>
    );
}

export default UseCard;