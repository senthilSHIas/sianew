export async function Preform1(data) {
    const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/submit/preForm`, {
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
    const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/submit/PreForm2`, {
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
    const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/submit/preForm3`, {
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
    const response = await fetch(`https://qa.vinbytes.com/sia-mvp/siaWebsite/get/single/preApplication`, {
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