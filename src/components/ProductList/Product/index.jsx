import { Link } from "react-router-dom";
const Product = (props)=>{

    const {id,images,title,price, category}= props.data;
    return (
         <div class="col-sm-3">
        <div class="card">
            <img src={images[0]} class="card-img-top" alt="..."></img>
          <div class="card-body">
            <h5 class="card-title text-muted">{title}</h5>
            <p class="card-text">
              ${price}
            </p>
            <Link to={`/products/${id}`} class="btn btn-primary">
              Select
            </Link>
          </div>
        </div>
      </div>
    )
}

export default Product