import './App.css';
import { Component } from 'react';
import Container from './component/Container';
import Counter from './component/Counter';
import Card from './component/Card';
import DidMount from './component/DidMount';
import DidUpdate from './component/DidUpdate';
import CounterFunc from './component/CounterFunc';
import HooksMouse from './component/HooksMouse';
import MouseContainer from './component/MouseContainer';
import IntervalTimer from './component/IntervalTimer';
import CounterOne from './component/CounterOne';
import CounterTwo from './component/CounterTwo';
import CounterThree from './component/CounterThree';
import FetchData2 from './component/FetchData2';
import ParentComponent from './component/ParentComponent';
import CounterMemo from './CounterMemo';
import FocusInput from './component/FocusInput';
import ClassTimer from './component/ClassTimer';
import FunctionTimer from './component/FunctionTimer';

class App extends Component {
  render() {
    return (
      <div className="App">
      {/* <header className="App-header"> */}
        {/* <h1>{this.props.type}</h1> */}
      {/* <Container/> */}
      {/* <Counter/> */}
      {/* <Card/> */}
      {/* <DidMount/> */}
      {/* <DidUpdate/> */}
      {/* <CounterFunc/> */}
      {/* <HooksMouse/> */}
      {/* <MouseContainer/> */}
      {/* <IntervalTimer/> */}
      {/* <CounterOne/> */}
      {/* <CounterTwo/> */}
      {/* <CounterThree/> */}
      {/*<FetchData2/>   {/*fetch data use useReducer and useEffect*/}
    {/* <ParentComponent/> {/*for learn useCallBack hook */}
     {/* <CounterMemo/>  for learn useMemo */}
    {/* <FocusInput/> */}
    {/* <ClassTimer/>
    <FunctionTimer/> */}
      {/* </header> */}
    </div>
  );
}
}

export default App;
