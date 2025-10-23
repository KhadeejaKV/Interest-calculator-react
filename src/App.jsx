import { useState } from 'react'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function App() {

  const [principle,setPrinciple] = useState(0)
  const [rate,setRate] = useState(0)
  const [year,setYear] = useState(0)
  const [interest,setInterest] = useState(0)

   const [invalidPrinciple,setInvalidprinciple] = useState(false)
   const [invalidRate,setInvalidrate] = useState(false)
    const [invalidYear,setInvalidyear] = useState(false)

  const validateInputs = (inputTag) =>{
    //console.log(typeof inputTag);
    const {name,value} =inputTag
    console.log(name,value);
    console.log(!!value.match(/^[0-9]*.?[0-9]+$/));
    if(name=="principle"){
      if(!!value.match(/^[0-9]*.?[0-9]+$/)){
        setPrinciple(value)
        setInvalidprinciple(false)
      }else{
       setInvalidprinciple(true)
      }
    }
    else if(name=="rate"){
      if(!!value.match(/^[0-9]*.?[0-9]+$/)){
        setRate(value)
        setInvalidrate(false)
      }else{
       setInvalidrate(true)
      }
    }
    else if(name=="year"){
      if(!!value.match(/^[0-9]*.?[0-9]+$/)){
        setYear(value)
        setInvalidyear(false)
      }else{
       setInvalidyear(true)
      }
    }
    
  }

   const handleCalculate = (e)=>{
      e.preventDefault()
      console.log("Inside calculate");
      if(principle && rate && year){
        setInterest(principle*rate*year/100)
      }else{
        alert("Please Fill the form")
      }
      
    }

    const handleReset =()=>{
      setInterest(0)
      setPrinciple(0)
      setYear(0)
      setRate(0)
      setInvalidprinciple(false)
      setInvalidrate(false)
      setInvalidyear(false)
    }

  return (
    <>
      <div style={{width:'100%',minHeight:'100vh'}} className="d-flex justify-content-center 
      align-items-center bg-dark">
        <div style={{width:'600px'}} className="bg-light rounded p-5" >
          <h3 className="text-center">Simple Interest Calculator</h3>
          <p className="text-center">Calculate Your Simple Interest Easily!</p>
            <div className="bg-info p-3 text-light text-center rounded">
              <h1> Rs{interest}</h1>
              <p className="fw-bolder">Total Sipmle Interest</p>
            </div>

            <form className="mt-5">
              {/* principle */}
              <div className="mb-3">
                <TextField
                  value={principle || ""}
                  onChange={(e)=>validateInputs(e.target)}
                  name="principle"
                  className="w-100" 
                  id="outlined-principle" 
                  label="Principle Amount" 
                  variant="outlined" />
              </div>

              {/*Invalid Principle*/}
              {invalidPrinciple && <div className="mb-3 text-danger fw-bolder">
                Invalid Principle Amount
              </div>}
              {/* rate */}
              <div className="mb-3">
                <TextField 
                  value={rate || ""}
                  onChange={(e)=>validateInputs(e.target)}
                  name="rate"
                   className="w-100" 
                   id="outlined-rate"
                   label="Rate" 
                   variant="outlined" />
              </div>

              {/*Invalid Rate*/}
              {invalidRate && <div className="mb-3 text-danger fw-bolder">
                Invalid Rate of Interest
              </div>}

              {/* year */}
              <div className="mb-3">
                <TextField 
                  value={year || ""}
                  onChange={(e)=>validateInputs(e.target)}
                  name="year"
                  className="w-100"
                  id="outlined-year" 
                  label="Year" 
                  variant="outlined" />
              </div>

              {/*Invalid Year*/}
              {invalidYear && <div className="mb-3 text-danger fw-bolder">
                Invalid Year
              </div>}

              <Stack direction="row" spacing={2}>
                <Button 
                  onClick={handleCalculate}
                  disabled={invalidPrinciple || invalidRate || invalidYear}
                  style={{width:'50%',height:'70px'}} className="bg-success" 
                  variant="contained">CALCULATE</Button>
                <Button 
                  onClick={handleReset}

                  style={{width:'50%',height:'70px'}}className="border border-danger text-danger" 
                  variant="outlined">RESET</Button>
              </Stack>
            </form>
        </div>
    </div>
    </>
  )
}

export default App
