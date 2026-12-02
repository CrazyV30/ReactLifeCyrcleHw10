import React from 'react';
class ProductInfo extends React.Component {
    constructor(props) {
        super(props);
    }
    componentDidUpdate(prevprops){
        console.log("Did update");
        console.log("prevprops" + JSON.stringify(prevprops));        
        console.log("props" + JSON.stringify(this.props));
    }
  render() {
    const { name, description } = this.props;
    return (
      <div>
        <h2>{name}</h2>
        <p>{description}</p>
      </div>
    );
  }
}
export default ProductInfo;