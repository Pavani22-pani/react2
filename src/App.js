import logo from './logo.svg';
import './App.css';
import Greet from './components/greet_func';
import Welcome from './components/greet_class';
import Hello from './components/hello_jsx';
import Wish from './components/hello_wjsx';
import Temp from './components/props';
import Temp2 from './components/props2';
import Message from  './components/message';
import Counter from  './components/counter';
import FunctionClick from  './components/function_click';
import ClassClick from  './components/classClick';
import EventBind from  './components/EventBind';
import ParentComponent from './components/parentComponent';
import Greeting from './components/Greeting1';
import NameList from './components/NameList';
import Stylesheet from './components/Stylesheet';
import Inline from './components/Inline';
import './styles.css';
import styles from './styles.modules.css';
import Form from './components/Form';
// import LifeCycleA from './components/LifeCycleA';
// import  FragmentDemo  from './components/FragmentDemo';
// import  Tables  from './components/Tables';
// import PureComp from './components/PureComp';
// import ParentComp from './components/ParentComp';
// import RefsDemo from './components/RefsDemo';
// import FocusInput from './components/FocusInput';
// import FRParentInput from './components/FRParentInput';
import PortalDemo from './components/PortalDemo'
import Hero from './components/Hero'
import ErrorBoundary from './components/ErrorBoundary';
import ClickCounter from './components/ClickCounter';
import HoverCounter from './components/HoverCounter';
import ClickCounter2 from './components/ClickCounter2';
import HoverCounter2 from './components/HoverCounter2';
import User from './components/User';
import CounterRender from './components/CounterRender';
import ComponentC from './components/ComponentC';
import { UserProvider } from './components/UserContext';
function App() {
  return (
    <div className="App">
      {/* --Styling 
        <h1 className='error'> Error</h1>
        <h1 className={styles.sucess}>Sucesss</h1> */}


      {/* <Greet></Greet>
      <Welcome></Welcome>
      <Hello> </Hello>
      <Wish/> */}
       {/*
      <Temp name='pavani' born='22/07/2004'> This is children props</Temp>
      <Temp name='Dhanu' born='5/03/2011'>
          <button>Action</button>
      </Temp>
      <Temp name='Cherry' born='12/03/2006'></Temp>
      <Temp2 name='Paru' born='04/01/2002'></Temp2>
      <Temp2 name='Amma' born='11/03/2000'></Temp2>
      <Temp2 name='Nanna' born='11/03/2000'></Temp2> 
      <Message/>
    
      <Counter/>  
      <FunctionClick></FunctionClick>
      <ClassClick></ClassClick>
      
      <EventBind></EventBind>
      <ParentComponent/>
      
      <Greeting/>
      <NameList/>

      <Stylesheet primary={true}/>
     <Inline/>
       <Form/>
       
    <LifeCycleA/>

     <FragmentDemo/>
    <Tables/>

       <ParentComp/>-->PureComponent and Regular component
        <RefsDemo/>-->Refs Demo
        
      <FocusInput/>--->Refs to class component

      <FRParentInput/>-->Forwarding refs

      <PortalDemo/>--->React Portal
       
      ********ErrorBoundary************
      <ErrorBoundary>
          <Hero heroName="Batman"></Hero>
      </ErrorBoundary>
      <ErrorBoundary> 
            <Hero heroName="Superman"></Hero>
      </ErrorBoundary>
      <ErrorBoundary>
            <Hero heroName="Joker"></Hero>
      </ErrorBoundary>
      
      **********HOC*******************
      <ClickCounter name='PAVANI'/>
      <HoverCounter/>
      
      ***********RENDER PROPS*************
      <ClickCounter2/>
      <HoverCounter2/>
      <User render={(isLoggedIn) =>isLoggedIn ? "PAVANI" : "Guest"}/>

      ************METHOD-1(RENDERV PROPS)**************
      <CounterRender { (count,ClickHandler) => 
        <ClickCounter2 count={count} ClickHandler={ClickHandler}/>
      }/>
      <CounterRender render={ (count,ClickHandler) => 
        <HoverCounter2 count={count} ClickHandler={ClickHandler}/>
      }/>

      **********METHOD-2(RENDER PROPS)*************
      <CounterRender>
      { (count,ClickHandler) => 
        <ClickCounter2 count={count} ClickHandler={ClickHandler}/>
      }
      </CounterRender>
      <CounterRender>
      { (count,ClickHandler) => 
        <HoverCounter2 count={count} ClickHandler={ClickHandler}/>
      }
      </CounterRender>
      */}
      <UserProvider value ="PAVANI">
          <ComponentC/>
      </UserProvider>


      

   




    </div>
  );
}

export default App;
