function selectEmployee(
  name: string,
  graduate: boolean,
  passNo: number,
  extraInfo?: any,
): void {
  if (graduate == true && extraInfo == undefined) {
    console.log(`Name: ${name}, Pass No: ${passNo}`);
    console.log(`Status: Selected`);
  } else if (graduate == true && extraInfo != undefined) {
    console.log(`Name: ${name}, Pass No: ${passNo}, Extra Info: ${extraInfo}`);
    console.log(`Status: Selected`);
  } else {
    console.log(`Name: ${name}, Pass No: ${passNo}`);
    console.log(`Status: Rejected`);
  }
}

selectEmployee("Nehzan Sada", false, 123);
