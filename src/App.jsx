
import './App.css'

function App() {

const Card = ({title}) =>{

  return(
    <div>
      <h2>
        {title}
      </h2>
    </div>
  )
}



  return (
    <>
    <div className='card-container'>
      <Card title="Start Wars" rating={5} isCool={true}/>
      <Card title="Avatar" rating={5} isCool={true}/>
      <Card title="The lion king" rating={5} isCool={true}/>
    </div>
    </>
  )
}

export default App
