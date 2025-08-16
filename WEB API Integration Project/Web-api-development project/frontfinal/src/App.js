import logo from './logo.svg';
import './App.css';
import {Card, Button, DatePicker}from'antd';
import Hello from './components/hello';  
import Goodbye from './components/goodbye';




let counter = 0

function onChange(date, dateString) {
  console.log(date, dateString);
}

function onClick(event) {
  console.log(counter++)
}

function App() {
  return (
    <div >
   <Hello name="Web API Development"/> 
   <Goodbye name="Web API Development"/> 
     
      <Card title="Default card" style={{ width: 300 }}>
        <p>Card content</p>
        <p>Card content</p>
        <p>Card content 123</p>
      </Card>
      
      <br/>
      
      <Button type="primary" onClick={onClick}>Button</Button>
      <Button type="danger">Button</Button>
      
      <br/>

      <DatePicker onChange={onChange} />
    </div>

  );
}

export default App;
