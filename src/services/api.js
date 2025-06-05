export async function uploadAndParseWorkbook(files) {
  if (!files || files.length === 0) {
    console.error("No files selected.");
    return null;
  }

  const formData = new FormData();
  files.forEach((file, index) => {
    formData.append('files', file);
  });

  try {
    const response = await fetch('https://aiinstantestimator-223a59f1e197.herokuapp.com/parse-xml-ver-2/', {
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