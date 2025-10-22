import React from "react";

const Cards = (props) => {
  return <div>

  < a href={props.elem.url} target="_blank" >
          <div className="h-40 w-44 overflow-hidden rounded-xl"   >
            <img className=" object-cover h-full w-full " src={props.elem.download_url} alt="error" />
          </div>
          <h2 > {props.elem.author} </h2>
        </a>









  </div>;
};

export default Cards;
