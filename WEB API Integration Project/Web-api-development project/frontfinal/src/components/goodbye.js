import React from 'react';  
  
class Goodbye extends React.Component {  
  
  constructor(props){  
    super(props);  
    this.state = {  
      color: "blue"  
    }  
  }  
  render() {  
    return (
<>
      <h1>Goodbye {this.props.name}</h1>
      <h2>Current colour is: {this.state.color}</h2>
</>
    )
  }  
}  
  
export default Goodbye;
