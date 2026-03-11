const blocksToHtml = (blocks) => {
    if (!blocks) return "";

    let html = `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #ffffff; padding: 20px; border-radius: 12px; border: 1px solid #e5e7eb;">`;

    blocks.forEach((b) => {
        const d = b.data;
        switch (b.type) {
            case "text":
                html += `<p style="font-size: ${d.size}px; color: ${d.color}; text-align: ${d.align}; font-weight: ${d.bold ? "bold" : "normal"}; font-style: ${d.italic ? "italic" : "normal"}; text-decoration: ${d.underline ? "underline" : "none"}; margin-bottom: 12px; line-height: 1.5;">${d.text.replace(/\n/g, "<br>")}</p>`;
                break;
            case "image":
                html += `<div style="text-align: center; margin-bottom: 16px;"><img src="${d.url}" style="width: ${d.width}%; border-radius: ${d.radius}px; display: inline-block;" /></div>`;
                break;
            case "button":
                html += `<div style="text-align: center; margin: 20px 0;"><a href="${d.link}" style="background: ${d.bg}; color: ${d.color}; padding: 12px 24px; text-decoration: none; border-radius: ${d.radius}px; font-weight: bold; display: inline-block;">${d.text}</a></div>`;
                break;
            case "divider":
                html += `<hr style="border: none; border-top: ${d.height}px solid ${d.color}; margin: 20px 0;" />`;
                break;
            default:
                break;
        }
    });

    html += `</div>`;
    return html;
};

export default blocksToHtml;
