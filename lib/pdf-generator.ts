import type { CV } from './types'

export async function generatePDFFromCV(cvData: CV['content'], includeWatermark: boolean = true) {
  // Dynamic import to ensure it runs on client-side only
  const html2pdf = (await import('html2pdf.js')).default

  const element = document.createElement('div')
  element.innerHTML = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; background: white; color: black;">
      ${
        includeWatermark
          ? `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 80px; opacity: 0.08; font-weight: bold; z-index: 0; color: #d4af37; white-space: nowrap; pointer-events: none;">
          DIGHA AI - FREE
        </div>
      `
          : ''
      }
      
      <div style="position: relative; z-index: 1;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #d4af37; padding-bottom: 20px;">
          <h1 style="margin: 0; font-size: 36px; font-weight: bold; color: #d4af37; letter-spacing: 1px;">${cvData.name || 'Your Name'}</h1>
          <p style="margin: 8px 0; font-size: 16px; color: #555; font-weight: 500;">${cvData.role || 'Professional'}</p>
          <div style="font-size: 12px; color: #777; line-height: 1.6;">
            ${cvData.contact?.email ? `<span>${cvData.contact.email}</span>` : ''}
            ${cvData.contact?.phone ? `<span> • ${cvData.contact.phone}</span>` : ''}
            ${cvData.contact?.location ? `<span> • ${cvData.contact.location}</span>` : ''}
          </div>
        </div>

        <!-- Professional Summary -->
        ${
          cvData.summary
            ? `
          <div style="margin-bottom: 25px;">
            <h2 style="font-size: 13px; font-weight: bold; color: #d4af37; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 2px;">Professional Summary</h2>
            <p style="margin: 0; line-height: 1.6; color: #333; font-size: 11px;">${cvData.summary}</p>
          </div>
        `
            : ''
        }

        <!-- Skills -->
        ${
          cvData.skills && cvData.skills.length > 0
            ? `
          <div style="margin-bottom: 25px;">
            <h2 style="font-size: 13px; font-weight: bold; color: #d4af37; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 2px;">Key Skills</h2>
            <p style="margin: 0; line-height: 1.6; color: #333; font-size: 11px;">${cvData.skills.join(' • ')}</p>
          </div>
        `
            : ''
        }

        <!-- Experience -->
        ${
          cvData.experience && cvData.experience.length > 0
            ? `
          <div style="margin-bottom: 25px;">
            <h2 style="font-size: 13px; font-weight: bold; color: #d4af37; margin: 0 0 15px 0; text-transform: uppercase; letter-spacing: 2px;">Professional Experience</h2>
            ${cvData.experience
              .map(
                exp => `
              <div style="margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between;">
                  <h3 style="margin: 0; font-size: 12px; font-weight: bold; color: #000;">${exp.position}</h3>
                  <span style="font-size: 11px; color: #666;">${exp.duration}</span>
                </div>
                <p style="margin: 2px 0 8px 0; font-size: 11px; color: #666; font-style: italic; font-weight: 500;">${exp.company}</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 10px; color: #333; line-height: 1.5;">
                  ${exp.description.map(desc => `<li style="margin-bottom: 3px;">${desc}</li>`).join('')}
                </ul>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }

        <!-- Education -->
        ${
          cvData.education && cvData.education.length > 0
            ? `
          <div style="margin-bottom: 25px;">
            <h2 style="font-size: 13px; font-weight: bold; color: #d4af37; margin: 0 0 15px 0; text-transform: uppercase; letter-spacing: 2px;">Education</h2>
            ${cvData.education
              .map(
                edu => `
              <div style="margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between;">
                  <h3 style="margin: 0; font-size: 12px; font-weight: bold; color: #000;">${edu.degree} in ${edu.field}</h3>
                  <span style="font-size: 11px; color: #666;">${edu.year}</span>
                </div>
                <p style="margin: 2px 0; font-size: 11px; color: #666;">${edu.school}</p>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>
    </div>
  `

  const options = {
    margin: [10, 10, 10, 10],
    filename: `${cvData.name || 'CV'}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
  }

  html2pdf().set(options).from(element).save()
}
