import './App.css';
import {useState} from 'react';

function App()
{

  let factorial = null;
  const [num,setNum] = useState("");
  const [submittedNum, setSubmittedNum] = useState(null);

  function updateNum(e)
  {
    setNum(e.target.value);
  }

  function checkNum(e)
  {
    e.preventDefault();
    setSubmittedNum(num);
  }

  if(submittedNum!==null&&submittedNum!=="")
  {
    factorial = 1;
    for(let i=1;i<=Number(submittedNum);i++)
    {
      factorial = factorial*i;
    }
  }

  return(
    <div className='App'>
      <h3>Factorial Calculator</h3>
      <p><strong>Please enter a number to calculate its factorial:</strong></p>
      <form onSubmit={checkNum}>
        <input type="number" min="0" value={num} onChange={updateNum}/>
        <button type="submit">Calcuate Factorial</button>
      </form>
      {
        factorial!==null?<p>The result is {factorial}</p>:submittedNum===""?<p>Please enter a valid input</p>:<p></p>
      }
    </div>
  )

}

export default App;