
import { BrowserRouter,Link,Routes,Route} from 'react-router-dom'
function Home(){
  return<h1> This is my Home Page </h1>
}
function About(){
  return <h1> This is my About Page </h1>
}

const App = () => {
  return (
    <BrowserRouter>
    <nav>
      <Link to="/">HOME</Link>
      <link to="/about">ABOUT US</link>
    </nav>

    <Routes>
      < Route path="/"element={<Home/>}/>
      < Route path="/about"element={<About/>}/>
    </Routes>
    </BrowserRouter>
      
    
  )
}

export default App
