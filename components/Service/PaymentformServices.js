export async function Form1(data) {
    const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/submit/form`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
        body: JSON.stringify(data)
      })
    if (await !response.ok) {
      const message = `An error has occured: ${response.status}`;
    throw new Error(message);
  }
    return await response.json();
}

export async function Form2(data) {
  const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/submit/form2`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
      body: JSON.stringify(data)
    })
  if (await !response.ok) {
    const message = `An error has occured: ${response.status}`;
  throw new Error(message);
}
  return await response.json();
}

export async function Form3(data) {
  const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/submit/form3`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
      body: JSON.stringify(data)
    })
  if (await !response.ok) {
    const message = `An error has occured: ${response.status}`;
  throw new Error(message);
}
  return await response.json();
}

export async function GetFormDatas(data) {
  const response = await fetch(`https://qa.vinbytes.com/sia-mvp/sia/get/single/studentApplication`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
      body: JSON.stringify(data)
    })
  if (await !response.ok) {
    const message = `An error has occured: ${response.status}`;
  throw new Error(message);
}
  return await response.json();
}
export async function GetFees(data) {
  console.log(data)
  const response = await fetch(`https://qa.vinbytes.com/sia-mvp//admission/get/single/batchAllocation`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
      body: JSON.stringify(data)
    })
  if (await !response.ok) {
    const message = `An error has occured: ${response.status}`;
  throw new Error(message);
}
  return await response.json();
}

export async function   GetTotalFees(data) {
  console.log(data)
  const response = await fetch(`https://qa.vinbytes.com/sia-mvp/admission/get/fee/amounts`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
      body: JSON.stringify(data)
    })
  if (await !response.ok) {
    const message = `An error has occured: ${response.status}`;
  throw new Error(message);
}
  return await response.json();
}

export async function GetPaymentLink(data) {
  console.log(data)
  const response = await fetch(`http://45.79.127.252:8082/siamvppaymentgateway/api/payment/pay/online/payuBiz`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin' : '*'},
      body: JSON.stringify(data)
    })
  if (await !response.ok) {
    const message = `An error has occured: ${response.status}`;
  throw new Error(message);
}
  return await response.json();
}

