import apiManager from "./apiManger";


const askOllama = async (prompt) =>{
    const headers = {
    "Content-Type": "application/json",
  };
  const data = { question: prompt };
  try {
    const result = await apiManager('POST', headers, data, 'ia/ask');
    console.log(result);
    return result;
  } catch (error) {
    console.error('Error en la solicitud:', error);
    return { error: error.message };
  }
};


export default {askOllama};