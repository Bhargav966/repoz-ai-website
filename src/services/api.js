export async function uploadAndParseWorkbook(file) {
    if (!file) {
      console.error("No file selected.");
      return null;
    }
  
    const formData = new FormData();
    formData.append('files', file);
  
    try {
      const response = await fetch('https://aiinstantestimator-223a59f1e197.herokuapp.com/parse_xml/', {
        method: 'POST',
        body: formData
      });
  
      if (!response.ok) {
        console.error(`HTTP error! status: ${response.status}`);
        return null;
      }
  
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error during API call:", error);
      return null;
    }
  }
  




 