export async function Step3post(data) {
    const response = await fetch(`https://qa.vinbytes.com/sia-mvp//admission/get/batchAllocation`, {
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