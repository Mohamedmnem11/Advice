import { render } from "@testing-library/react";
import { useState, useEffect } from "react";

function Home() {
  const [content, setContent] = useState(null);
  const [translatedContent, setTranslatedContent] = useState(null); // حالة للنص المترجم
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAdvice = () => {
    setLoading(true);
    fetch("https://api.adviceslip.com/advice")
      .then((response) => response.json())
      .then((data) => {
        setContent(data.slip);
        setTranslatedContent(null); // إعادة تعيين النص المترجم عند جلب نصيحة جديدة
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching advice:", error);
        setError("Failed to load advice");
        setLoading(false);
      });
  };

  // دالة الترجمة باستخدام LibreTranslate
  const translateAdvice = async () => {
    if (!content?.advice) return;

    try {
      const response = await fetch("https://libretranslate.com/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: content.advice, // النص المراد ترجمته
          source: "en", // اللغة الأصلية (الإنجليزية)
          target: "ar", // اللغة المستهدفة (العربية)
        }),
      });

      const data = await response.json();
      setTranslatedContent(data.translatedText); // تخزين النص المترجم
    } catch (error) {
      console.error("Error translating advice:", error);
      setError("Failed to translate advice");
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <>
      <div className="card text-center w-50 m-auto my-5">
        <div className="card-body p-4">
          <h3 className="accordion-collapse">Advice</h3>
          <p className="card-text alert alert-success p-2">
            {translatedContent || content?.advice || "No advice available"}
          </p>
          <button className="btn btn-primary me-2" onClick={fetchAdvice}>
            Give me other advice
          </button>
          <button className="btn btn-secondary" onClick={translateAdvice}>
            Translate to Arabic
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;