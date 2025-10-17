import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import './style.css';

const ProductDetail = () => {
  const [productDetail, setProductDetail] = useState({});
  const [mainImage, setMainImage] = useState('');

  const {id} = useParams();

  const fetchProductDetail = () => {
    axios
      .get(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((response) => {
        setProductDetail(response.data);
      })
      .catch((error) =>
        console.error("Error fetching product detail ->", error)
      );
  };

  useEffect(() => {
    fetchProductDetail();
  }, [id]);

//   useEffect(() => {
//   if (productDetail.images && productDetail.images.length > 0) {
//     setMainImage(productDetail.images[0]);
//   }
// }, [productDetail]);

  return (
       <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="row no-gutters">
              {/* Product Image */}
              <div className="col-md-5">
                <img
                  src={mainImage || productDetail.images?.[0]}
                  alt={productDetail.title || "Product Image"}
                  className="img-fluid rounded-start"
                />
              </div>

              {/* Product Details */}
              <div className="col-md-7">
                <div className="card-body">
                  <h3 className="card-title">{productDetail.title}</h3>
                  <hr className="mb-3" />
                  <h4 className="text-primary mb-3">${productDetail.price}</h4>
                  <p className="card-text">{productDetail.description}</p>

                  {/* Add to Cart Button */}
                  <button type="button" className="btn btn-primary btn-lg mt-3">
                    <i className="bi bi-cart-fill me-2"></i>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Optional Image Gallery */}
          { productDetail.images && productDetail.images?.length > 1 && (
              <div className="card-footer">
                <div className="d-flex flex-wrap gap-2">
                   {productDetail.images?.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`thumbnail-${index}`}
                      className="img-thumbnail"
                      style={{ width: "60px", cursor: "pointer" }}
                      onClick={() => setMainImage(img)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

  );
};

export default ProductDetail;
