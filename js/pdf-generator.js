document.addEventListener("DOMContentLoaded", function() {
    var btn = document.getElementById("download-cv");
    if (btn) btn.addEventListener("click", downloadCV);
});

function downloadCV() {
    var lang = window.i18n?.getCurrentLang() || "es";
    var es = lang === "es";

    // Crear un elemento temporal con el contenido del CV
    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = buildCV(es);
    tempDiv.style.cssText = getPrintStyles();
    
    // Añadir el elemento temporal al body para que html2canvas lo capture correctamente
    document.body.appendChild(tempDiv);
    
    // Configurar opciones de html2pdf - corregir alineación y viewport
    var opt = {
        margin: 10,
        filename: es ? 'Daniel_Cabrera_Rincon_CV_ES.pdf' : 'Daniel_Cabrera_Rincon_CV_EN.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 1,
            scrollX: 0,
            scrollY: 0,
            width: tempDiv.scrollWidth,
            height: tempDiv.scrollHeight,
            useCORS: true,
            allowTaint: true
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Generar y descargar el PDF
    html2pdf().set(opt).from(tempDiv).save().then(() => {
        // Remover el elemento temporal después de generar el PDF
        document.body.removeChild(tempDiv);
    });
}

function getPrintStyles() {
    return "font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #333; line-height: 1.4; padding: 15px; background: white; width: 100%; max-width: 800px; margin: 0; word-wrap: break-word; overflow-wrap: break-word; position: absolute; left: 0; top: 0;";
}

function buildCV(es) {
    // Obtener datos del JSON de traducciones
    var translations = window.i18n?.getCurrentTranslations();
    var jobs = translations?.experience?.jobs || [];

    // Incluir hasta el primer trabajo ABAP (2021) en el PDF
    var topJobs = jobs.slice(0, 9);

    var profile = es
        ? "Ingeniero de Software e Industrial, desarrollador SAP ABAP desde 2021 en los módulos FI, SD, MM y HR. 13 años en Colgas (2010-2023), donde coordiné procesos y requerimientos SAP del lado del negocio y empecé en ABAP. También desarrollo soluciones Full Stack con Go, PostgreSQL y Docker. Fundador de Colombia-IA, iniciativa open-source para democratizar la inteligencia artificial."
        : "Software and Industrial Engineer, SAP ABAP developer since 2021 in the FI, SD, MM, and HR modules. 13 years at Colgas (2010-2023), where I coordinated SAP processes and requirements on the business side and started in ABAP. I also build Full Stack solutions with Go, PostgreSQL, and Docker. Founder of Colombia-IA, an open-source initiative to democratize AI.";

    var html = "";
    html += "<div style='font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #333; line-height: 1.4; padding: 15px; background: white; width: 100%; max-width: 800px; margin: 0; word-wrap: break-word; overflow-wrap: break-word; position: relative;'>";
    
    html += "<h1 style='font-size: 24px; color: #0A192F; text-align: center; margin-bottom: 5px;'>DANIEL CABRERA RINCÓN</h1>";
    html += "<p style='text-align: center; color: #555; margin-bottom: 5px; font-size: 14px;'>SAP ABAP Consultant | Full Stack Developer</p>";
    html += "<p style='text-align: center; font-size: 11px; color: #666; margin-bottom: 15px;'>danielcabrerarincon@gmail.com | +57 322 253 9049<br>linkedin.com/in/daniel-cabrera-ia | github.com/DanielCRincon</p>";

    html += "<h2 style='font-size: 16px; color: #0A192F; border-bottom: 2px solid #0A192F; padding-bottom: 3px; margin: 15px 0 10px 0;'>" + (es ? "PERFIL PROFESIONAL" : "PROFESSIONAL PROFILE") + "</h2>";
    html += "<p style='margin-bottom: 12px; font-size: 12px; text-align: justify;'>" + profile + "</p>";

    html += "<h2 style='font-size: 16px; color: #0A192F; border-bottom: 2px solid #0A192F; padding-bottom: 3px; margin: 15px 0 10px 0;'>" + (es ? "EXPERIENCIA PROFESIONAL" : "PROFESSIONAL EXPERIENCE") + "</h2>";

    for (var i = 0; i < topJobs.length; i++) {
        var job = topJobs[i];
        html += "<div style='margin-bottom: 12px; page-break-inside: avoid;'>";
        html += "<div style='display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 3px;'><span style='font-weight: bold; font-size: 14px;'>" + job.title + "</span><span style='font-size: 11px; color: #666;'>" + job.date + "</span></div>";
        html += "<div style='font-style: italic; color: #555; font-size: 12px; margin-bottom: 5px;'>" + job.company + " | " + job.location + "</div>";

        // Usar las descripciones del JSON (array de responsabilidades)
        if (job.description && job.description.length > 0) {
            html += "<ul style='margin-left: 20px; margin-top: 5px; font-size: 12px;'>";
            for (var j = 0; j < job.description.length; j++) {
                html += "<li style='margin-bottom: 3px; text-align: justify;'>" + job.description[j] + "</li>";
            }
            html += "</ul>";
        }

        // Tags/tecnologías - wrapping básico
        if (job.tags && job.tags.length > 0) {
            html += "<div style='font-size: 10px; color: #0A192F; margin-top: 5px; font-style: italic; word-wrap: break-word; overflow-wrap: break-word;'>" + job.tags.join(" | ") + "</div>";
        }

        html += "</div>";
    }

    html += "<h2 style='font-size: 16px; color: #0A192F; border-bottom: 2px solid #0A192F; padding-bottom: 3px; margin: 15px 0 10px 0;'>" + (es ? "HABILIDADES TÉCNICAS" : "TECHNICAL SKILLS") + "</h2>";
    html += "<div style='margin-bottom: 12px; font-size: 12px;'>";
    html += "<div style='margin-bottom: 5px;'><span style='font-weight: bold;'>SAP:</span> FI, SD, MM, HR, PM, BAPIs, User Exits, Enhancements, SmartForms, ALV, RFC, OData, SAP Gateway</div>";
    html += "<div style='margin-bottom: 5px;'><span style='font-weight: bold;'>Development:</span> Go, JavaScript, Python, C#, HTML5, CSS3, REST APIs, Docker, Git</div>";
    html += "<div style='margin-bottom: 5px;'><span style='font-weight: bold;'>Databases:</span> PostgreSQL, SAP HANA, SQLite, SQL</div>";
    html += "<div style='margin-bottom: 5px;'><span style='font-weight: bold;'>" + (es ? "Metodologías" : "Methodologies") + ":</span> Scrum, Agile, PMI</div>";
    html += "</div>";

    html += "<h2 style='font-size: 16px; color: #0A192F; border-bottom: 2px solid #0A192F; padding-bottom: 3px; margin: 15px 0 10px 0;'>" + (es ? "EDUCACIÓN" : "EDUCATION") + "</h2>";
    html += "<div style='margin-bottom: 8px; font-size: 12px;'><span style='font-weight: bold; color: #0A192F;'>2022</span> - " + (es ? "Ingeniero de Software" : "Software Engineer") + " - Politécnico GranColombiano</div>";
    html += "<div style='margin-bottom: 8px; font-size: 12px;'><span style='font-weight: bold; color: #0A192F;'>2006</span> - " + (es ? "Ingeniero Industrial" : "Industrial Engineer") + " - Escuela Colombiana de Ingeniería</div>";

    html += "<h2 style='font-size: 16px; color: #0A192F; border-bottom: 2px solid #0A192F; padding-bottom: 3px; margin: 15px 0 10px 0;'>" + (es ? "CERTIFICACIONES" : "CERTIFICATIONS") + "</h2>";
    html += "<ul style='margin-left: 20px; margin-top: 5px; font-size: 12px;'>";
    html += "<li style='margin-bottom: 3px;'>Scrum Master Professional (SMPC) - CertiProf</li>";
    html += "<li style='margin-bottom: 3px;'>Scrum Product Owner Professional (SPOPC) - CertiProf</li>";
    html += "<li style='margin-bottom: 3px;'>Agile Coach Professional (ACPC) - CertiProf</li>";
    html += "<li style='margin-bottom: 3px;'>IBM Machine Learning Foundations - IBM</li>";
    html += "<li style='margin-bottom: 3px;'>SAP UI5 - Logali Group</li>";
    html += "</ul>";

    html += "<p style='text-align: center; margin-top: 20px; font-size: 10px; color: #999;'>danielcrincon.github.io</p>";
    html += "</div>";

    return html;
}
