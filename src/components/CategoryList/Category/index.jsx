import { Link } from "react-router-dom";
const Category = (props) => {
    const {id,name,image} = props.data;
  return (
    <div class="col-sm-3">
      <div class="card">
        <img src={image} class="card-img-top" alt={name}/>
        <div class="card-body">
          <h5 class="card-title">{name}</h5>
          {/* <p class="card-text">
            With supporting text below as a natural lead-in to additional
            content.
          </p> */}
          <Link href="/category" class="btn btn-primary">
            Select
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Category;
