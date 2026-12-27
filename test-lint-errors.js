// Test file with ESLint and Prettier errors
export function testFunction() {
  const unusedVariable = 42;  // ESLint error: unused variable
  
const unformattedCode=  "This has poor formatting"   // Prettier and ESLint error: missing semicolon
  
  return   "test"
}

function anotherFunction( param1,param2  ) {  // Prettier error: inconsistent spacing
  if(param1==param2){  // ESLint error: should use === instead of ==
    console.log("equal")  // Missing semicolon - Prettier error
  }
  return param1  // Missing semicolon - Prettier error
}
