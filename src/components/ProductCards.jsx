import "./productCard.css"
export default function ProductCard(props) {
    return(
        <div>
            <h1>{props.name}</h1>
            <p>{props.price}</p>
            <img src={props.img} alt={props.name} />
            <button>Add to Card</button>
        </div>
    )
}
