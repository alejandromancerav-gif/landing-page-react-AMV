import React from "react"

const Card = ({ image, title, text }) => {
    return (
         <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
                <img 
                src={image} 
                className="card-img-top" 
                alt={title}
                />
                <div className="card-body text-center">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">{text}</p>
                </div>
                <div className="card-footer text-center">
                    <a href="#" className="btn btn-primary">
                        Find out More!
                    </a>
                </div>
            </div>
         </div>
    );
};

export default Card;