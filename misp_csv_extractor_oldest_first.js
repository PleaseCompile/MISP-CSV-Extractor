// Function to extract table data and convert to CSV (เรียงจากเก่าสุดไปใหม่สุด)
function extractTableToCSV() {
    // Find the table body
    const tbody = document.querySelector('tbody');
    if (!tbody) {
        console.log('ไม่พบตาราง tbody');
        return;
    }

    // Get all data rows (skip the header row)
    const rows = tbody.querySelectorAll('tr:not(:first-child)');
    
    if (rows.length === 0) {
        console.log('ไม่พบข้อมูลในตาราง');
        return;
    }

    // Define CSV headers
    const headers = [
        'ID',
        'Creator Org', 
        'Owner Org',
        'Clusters',
        'Tags', 
        'Attribute Count',
        'Correlation Count',
        'Creator User',
        'Date',
        'Info',
        'Distribution',
        'Published'
    ];

    // Initialize CSV content with headers
    let csvContent = headers.join(',') + '\n';

    // แปลง NodeList เป็น Array และ reverse เพื่อให้เรียงจากเก่าสุดไปใหม่สุด
    const rowsArray = Array.from(rows).reverse();

    // Process each row (ตอนนี้เรียงจากเก่าสุดไปใหม่สุดแล้ว)
    rowsArray.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length === 0) return;

        const rowData = [];

        // Extract ID from the row id attribute
        const eventId = row.id ? row.id.replace('event_', '') : '';
        rowData.push(eventId);

        // Extract Creator Org (usually in column index around 2-3)
        const creatorOrg = extractTextFromCell(cells[2]) || '';
        rowData.push(creatorOrg);

        // Extract Owner Org (usually in column index around 3-4) 
        const ownerOrg = extractTextFromCell(cells[3]) || '';
        rowData.push(ownerOrg);

        // Extract Clusters (look for cluster tags/badges)
        const clusters = extractClusters(cells[5]);
        rowData.push(clusters);

        // Extract Tags (look for tag badges)
        const tags = extractTags(cells[6]);
        rowData.push(tags);

        // Extract Attribute Count
        const attrCount = extractTextFromCell(cells[7]) || '0';
        rowData.push(attrCount);

        // Extract Correlation Count
        const corrCount = extractTextFromCell(cells[8]) || '0';
        rowData.push(corrCount);

        // Extract Creator User
        const creatorUser = extractTextFromCell(cells[9]) || '';
        rowData.push(creatorUser);

        // Extract Date
        const date = extractTextFromCell(cells[10]) || '';
        rowData.push(date);

        // Extract Info/Title
        const info = extractTextFromCell(cells[11]) || '';
        rowData.push(info);

        // Extract Distribution
        const distribution = extractTextFromCell(cells[12]) || '';
        rowData.push(distribution);

        // Check if published (look for fa-upload icon vs fa-times)
        const publishedIcon = cells[1].querySelector('i');
        const isPublished = publishedIcon && !publishedIcon.classList.contains('fa-times');
        rowData.push(isPublished ? 'Yes' : 'No');

        // Clean and escape CSV data
        const cleanedData = rowData.map(field => {
            // Remove line breaks and extra spaces
            let cleaned = String(field).replace(/[\r\n]+/g, ' ').trim();
            // Escape quotes and wrap in quotes if contains comma
            if (cleaned.includes(',') || cleaned.includes('"')) {
                cleaned = '"' + cleaned.replace(/"/g, '""') + '"';
            }
            return cleaned;
        });

        csvContent += cleanedData.join(',') + '\n';
    });

    // Download CSV file
    downloadCSV(csvContent, 'misp_events_oldest_first_' + new Date().toISOString().split('T')[0] + '.csv');
    
    console.log('ดึงข้อมูล ' + rows.length + ' แถวเรียบร้อยแล้ว (เรียงจากเก่าสุดไปใหม่สุด)');
    return csvContent;
}

// Helper function to extract text from a cell
function extractTextFromCell(cell) {
    if (!cell) return '';
    
    // Try to get text content, avoiding hidden elements
    const visibleElements = cell.querySelectorAll(':not([style*="display: none"]):not([style*="display:none"])');
    let text = '';
    
    if (visibleElements.length > 0) {
        visibleElements.forEach(el => {
            const elementText = el.textContent || el.innerText || '';
            if (elementText.trim()) {
                text += elementText.trim() + ' ';
            }
        });
    } else {
        text = cell.textContent || cell.innerText || '';
    }
    
    return text.trim();
}

// Helper function to extract cluster information
function extractClusters(cell) {
    if (!cell) return '';
    
    const clusterElements = cell.querySelectorAll('.label, .badge, [class*="cluster"]');
    const clusters = [];
    
    clusterElements.forEach(el => {
        const text = (el.textContent || el.innerText || '').trim();
        if (text && !clusters.includes(text)) {
            clusters.push(text);
        }
    });
    
    return clusters.join('; ');
}

// Helper function to extract tag information  
function extractTags(cell) {
    if (!cell) return '';
    
    const tagElements = cell.querySelectorAll('.label, .badge, [class*="tag"]');
    const tags = [];
    
    tagElements.forEach(el => {
        const text = (el.textContent || el.innerText || '').trim();
        if (text && !tags.includes(text)) {
            tags.push(text);
        }
    });
    
    return tags.join('; ');
}

// Function to download CSV file
function downloadCSV(csvContent, filename) {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        console.log('ดาวน์โหลดไฟล์: ' + filename);
    } else {
        console.log('เบราว์เซอร์ไม่รองรับการดาวน์โหลดไฟล์');
    }
}

// Function to extract specific event details (alternative approach) - เรียงจากเก่าสุดไปใหม่สุด
function extractEventDetails() {
    const events = [];
    const eventRows = document.querySelectorAll('tr[id^="event_"]');
    
    // แปลงเป็น Array และ reverse เพื่อเรียงจากเก่าสุดไปใหม่สุด
    const eventRowsArray = Array.from(eventRows).reverse();
    
    eventRowsArray.forEach(row => {
        const event = {};
        const cells = row.querySelectorAll('td');
        
        // Extract event ID from row ID
        event.id = row.id.replace('event_', '');
        
        // Extract other details based on the MISP structure
        if (cells.length >= 12) {
            // Published status
            const publishIcon = cells[1].querySelector('i');
            event.published = publishIcon && !publishIcon.classList.contains('fa-times');
            
            // Organization info
            event.creator_org = extractTextFromCell(cells[2]);
            event.owner_org = extractTextFromCell(cells[3]);
            
            // Event details
            event.clusters = extractClusters(cells[5]);
            event.tags = extractTags(cells[6]);
            event.attr_count = extractTextFromCell(cells[7]);
            event.corr_count = extractTextFromCell(cells[8]);
            event.creator_user = extractTextFromCell(cells[9]);
            event.date = extractTextFromCell(cells[10]);
            event.info = extractTextFromCell(cells[11]);
            event.distribution = extractTextFromCell(cells[12]);
        }
        
        events.push(event);
    });
    
    return events;
}

// Run the extraction
console.log('เริ่มดึงข้อมูลจากตาราง MISP Events... (เรียงจากเก่าสุดไปใหม่สุด)');
extractTableToCSV();

// Alternative: Return JSON data for further processing
// const eventData = extractEventDetails();
// console.log('ข้อมูล Events (เรียงจากเก่าสุดไปใหม่สุด):', eventData);