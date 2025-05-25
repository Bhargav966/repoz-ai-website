import React, { useState, useEffect } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Download, Send, ChevronDown, ChevronUp } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
    File,
    Layers,
    Table,
    Calculator,
    Settings,
    LayoutDashboard,
    Database,
    DatabaseZap,
    ShieldCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import { sendChatMessageToAI } from "@/services/chatApi";
import ChatResponse from "@/components/reporteta/ChatResponse";
import FAQSection from "@/components/reporteta/FAQSection";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ChatMessage } from "@/components/reporteta/ChatResponse";

interface ResultsSectionProps {
    selectedTab: string;
    onTabChange: (value: string) => void;
    apiData: any;
}

interface ReportSummary {
    reportName: string;
    sheets: number;
    tables: number;
    calculations: number;
    parameters: number;
    dashboards: number;
    publishedDatasource: number;
    embeddedDatasource: number;
    rls: string;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({
    selectedTab,
    onTabChange,
    apiData,
}) => {
    const [reportSummary, setReportSummary] = useState<ReportSummary>({
        reportName: "",
        sheets: 0,
        tables: 0,
        calculations: 0,
        parameters: 0,
        dashboards: 0,
        publishedDatasource: 0,
        embeddedDatasource: 0,
        rls: "",
    });
    const [chatInput, setChatInput] = useState("");
    const [isChatLoading, setIsChatLoading] = useState(false);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [openDetails, setOpenDetails] = useState<number[]>([]);

    useEffect(() => {
        if (apiData && selectedTab === "summary") {
            const rawData = apiData?.data || apiData;
            if (rawData && rawData.length > 0 && rawData[0]?.summary) {
                const val = rawData[0].summary;
                setReportSummary({
                    reportName: val.report_name || "N/A",
                    sheets: val.sheets || 0,
                    tables: val.tables || 0,
                    calculations: val.calculations || 0,
                    parameters: val.parameters || 0,
                    dashboards: val.dashboards || 0,
                    publishedDatasource: val.published_datasource || 0,
                    embeddedDatasource: val.embedded_datasource || 0,
                    rls: val.rls || "NO",
                });
            }
        }
    }, [apiData, selectedTab]);

    const generateMessageId = () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    };

    const handleSendMessage = async (event?: React.MouseEvent<HTMLButtonElement> | string) => {
        let messageToSend: string | undefined;

        if (typeof event === 'string') {
            // Called from handleChildChange (FAQSection)
            messageToSend = event;
        } else {
            // Called from the "Send" button onClick
            messageToSend = chatInput;
        }

        if (messageToSend && messageToSend.trim() && reportSummary) {
            // Add user message to chat history
            const userMessage: ChatMessage = {
                id: generateMessageId(),
                type: 'user',
                content: messageToSend,
                
            };
            
            setChatHistory(prev => [...prev, userMessage]);
            setIsChatLoading(true);
            
            try {
                const aiResponseData = await sendChatMessageToAI(reportSummary, messageToSend);
                
                // Add AI response to chat history
                const aiMessage: ChatMessage = {
                    id: generateMessageId(),
                    type: 'ai',
                    content: aiResponseData,
                    
                };
                
                setChatHistory(prev => [...prev, aiMessage]);
            } catch (error) {
                console.error("Error sending chat message:", error);
                
                // Add error message to chat history
                const errorMessage: ChatMessage = {
                    id: generateMessageId(),
                    type: 'ai',
                    content: "Sorry, there was an error processing your request.",
                    
                };
                
                setChatHistory(prev => [...prev, errorMessage]);
            } finally {
                setIsChatLoading(false);
                setChatInput("");
            }
        } else if (!apiData) {
            toast.error("Please upload a file and submit it before using the AI Chat.");
            onTabChange("summary");
        }
    };

    const handleChildChange = (childElementData: string) => {
        setChatInput(childElementData);
        handleSendMessage(childElementData);
    };

    const copyToClipboard = (index: number, reportDetails: any) => {
        const detailsContent = document.getElementById(`details-content-${index}`);
        
        if (detailsContent) {
            // Create a temporary element to hold formatted text
            const tempElement = document.createElement('div');
            tempElement.innerHTML = detailsContent.innerHTML;
            
            // Format the text for clipboard
            const textToCopy = `
Report Details for: ${reportDetails.report_name}

Summary:
- Sheets: ${reportSummary.sheets}
- Tables: ${reportSummary.tables}
- Calculations: ${reportSummary.calculations}
- Parameters: ${reportSummary.parameters}
- Dashboards: ${reportSummary.dashboards}
- Published Data Sources: ${reportSummary.publishedDatasource}
- Embedded Data Sources: ${reportSummary.embeddedDatasource}
- RLS: ${reportSummary.rls}

${tempElement.textContent}
            `;
            
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    toast.success("Report details copied to clipboard");
                })
                .catch(err => {
                    console.error("Failed to copy text: ", err);
                    toast.error("Failed to copy details");
                });
        }
    };

    const toggleDetails = (index: number) => {
        setOpenDetails(prev => {
            if (prev.includes(index)) {
                return prev.filter(i => i !== index);
            } else {
                return [...prev, index];
            }
        });
    };

    const downloadSummaryXLSX = () => {
        const summaryData = [
            ["Report Name", "Sheets", "Tables", "Calculations", "Parameters", "Dashboards", "Published Data Sources", "Embedded Data Sources", "RLS"],
            [
                reportSummary.reportName,
                reportSummary.sheets,
                reportSummary.tables,
                reportSummary.calculations,
                reportSummary.parameters,
                reportSummary.dashboards,
                reportSummary.publishedDatasource,
                reportSummary.embeddedDatasource,
                reportSummary.rls,
            ],
        ];
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, ws, "Summary");
        const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([new Uint8Array(wbout)], { type: 'application/octet-stream' });
        saveAs(blob, `${reportSummary.reportName || 'report'}_summary.xlsx`);
    };

    const truncatedReportName =
        reportSummary.reportName.length > 6
            ? reportSummary.reportName.substring(0, 6) + "..."
            : reportSummary.reportName;

    const formatList = (title: string, items: string | string[]) => (
        <div>
            <p className="sub-section-title"><strong>{title}</strong></p>
            <ul>
                {Array.isArray(items)
                    ? items.length
                        ? items.map((item, index) => <li key={index}>{item}</li>)
                        : <li>None</li>
                    : items
                        ? <li>{items}</li>
                        : <li>None</li>}
            </ul>
        </div>
    );

    const formatCalculations = (calculations: any[]) => (
        <div>
            <p className="sub-section-title"><strong>Calculations</strong></p>
            <ul>
                {calculations.map((calc: any, index: number) => (
                    <li key={index}>
                        {String(Object.keys(calc)[0])}: {String(Object.values(calc)[0])}
                    </li>
                ))}
            </ul>
        </div>
    );

    const downloadPDF = async (index: number, reportName: string) => {
        const detailsElement = document.querySelector(`.details-${index}`) as HTMLElement | null;
        if (!detailsElement) {
            console.error("Details element not found.");
            return;
        }

        const summarySection = detailsElement.querySelector('.summary-section');
        const detailsSection = detailsElement.querySelector('.details-section');
        const summaryTable = detailsElement.querySelector('.summary-table');

        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth() - 20; 
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const margin = 10;
        const pageHeight = pdfHeight - margin * 2;

        try {
            const canvas = await html2canvas(detailsElement, { scale: 1 });
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = pdfWidth;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            let yOffset = 0;
            let currentPage = 0;

            while (yOffset < imgHeight) {
                if (currentPage > 0) pdf.addPage();
                const remainingHeight = Math.min(pageHeight, imgHeight - yOffset);

                const pageCanvas = document.createElement('canvas');
                pageCanvas.width = canvas.width;
                pageCanvas.height = (remainingHeight / imgHeight) * canvas.height;

                const ctx = pageCanvas.getContext('2d');
                ctx?.drawImage(
                    canvas,
                    0, yOffset * (canvas.height / imgHeight),
                    canvas.width, pageCanvas.height,
                    0, 0,
                    pageCanvas.width, pageCanvas.height
                );

                const pageImgData = pageCanvas.toDataURL('image/png');
                const pageImgHeight = (pageCanvas.height * imgWidth) / pageCanvas.width;

                pdf.addImage(pageImgData, 'PNG', margin, margin, imgWidth, pageImgHeight);

                yOffset += pageHeight;
                currentPage++;
            }

            pdf.save(`Details-${reportName}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
        } finally {
            if (summarySection instanceof HTMLElement) {
                summarySection.style.backgroundColor = "";
                summarySection.style.color = "";
            }
            if (detailsSection instanceof HTMLElement) {
                detailsSection.style.backgroundColor = "";
                detailsSection.style.color = "";
            }
            if (summaryTable instanceof HTMLElement) {
                summaryTable.style.backgroundColor = "";
                summaryTable.style.color = "";
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Estimation Results</h2>
            </div>
            <RadioGroup
                defaultValue={selectedTab}
                value={selectedTab}
                onValueChange={onTabChange}
                className="flex items-center space-x-4"
            >
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="summary" id="summary" />
                    <label
                        htmlFor="summary"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Summary
                    </label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="details" id="details" />
                    <label
                        htmlFor="details"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Details
                    </label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ai-chat" id="ai-chat" />
                    <label
                        htmlFor="ai-chat"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        AI Chat
                    </label>
                </div>
            </RadioGroup>
            <div className="grid md:grid-cols-2 gap-10 animate-fade-up">
                {selectedTab === "summary" && (
                    <Card className="glass-card overflow-hidden">
                        <CardContent className="p-4">
                            <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Report Name
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <File className="h-6 w-6 text-blue-500" />
                                        <p className="text-sm font-semibold text-gray-900">
                                            {truncatedReportName}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Sheets</p>
                                    <div className="flex items-center space-x-2">
                                        <Layers className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.sheets}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Tables</p>
                                    <div className="flex items-center space-x-2">
                                        <Table className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.tables}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Calculations
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <Calculator className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.calculations}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Parameters
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <Settings className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.parameters}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Dashboards
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <LayoutDashboard className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.dashboards}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Published Datasource
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <Database className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.publishedDatasource}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        Embedded Datasource
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <DatabaseZap className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.embeddedDatasource}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">RLS</p>
                                    <div className="flex items-center space-x-2">
                                        <ShieldCheck className="h-4 w-4 text-blue-500" />
                                        <p className="text-lg font-semibold text-gray-900">
                                            {reportSummary.rls}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="border-t bg-gray-50 flex items-center justify-center py-3">
                            <Button variant="outline" size="sm" className="text-xs gap-1.5" onClick={downloadSummaryXLSX}>
                                <Download className="h-3.5 w-3.5" />
                                Download Summary
                            </Button>
                        </CardFooter>
                    </Card>
                )}

                {selectedTab === "details" && apiData && (
                    <Card className="glass-card col-span-2">
                        <CardHeader>
                            <CardTitle className="text-blue-900">Report Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {(apiData.data || apiData).map((report: any, index: number) => {
                                const liveExtractValues = Object.entries(report.details.live_extract || {}).map(([_, val]) => String(val));
                                const isOpen = openDetails.includes(index);
                                
                                return (
                                    <div key={index} className="workbook-section border rounded-lg overflow-hidden">
                                        <div className="workbook-title flex items-center justify-between p-3 bg-gray-50 cursor-pointer">
                                            <span className="font-medium text-blue-900">Workbook: {report.details.report_name}</span>
                                            <div className="summary-actions flex space-x-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    title="Copy Details"
                                                    className="h-7 w-7 p-0"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        copyToClipboard(index, report.details);
                                                    }}
                                                >
                                                    <Copy className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    title={isOpen ? "Collapse" : "Expand"}
                                                    className="h-7 w-7 p-0"
                                                    onClick={() => toggleDetails(index)}
                                                >
                                                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    title="Download PDF"
                                                    className="h-7 w-7 p-0"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        downloadPDF(index, report.details.report_name);
                                                    }}
                                                >
                                                    <Download className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        
                                        {isOpen && (
                                            <div className={`details-${index} collapsible-content p-4`}>
                                                <div className="summary-section">
                                                    <p className="sub-section-title" style={{color:"white", backgroundColor:"#13455e", padding:"10px", width:"105%", fontSize:"large"}}><strong>Summary</strong></p>
                                                    <table className="summary-table" style={{ width: "100%", borderCollapse: "collapse", marginTop:"10px" }}>
                                                        <thead>
                                                          <tr>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Report Name</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Sheets</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Tables</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Calculations</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Parameters</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Dashboards</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Published Data Sources</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Embedded Data Sources</th>
                                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>RLS</th>
                                                          </tr>
                                                        </thead>
                                                        <tbody>
                                                          <tr>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.reportName || "N/A"}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.sheets}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.tables}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.calculations}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.parameters}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.dashboards}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.publishedDatasource}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.embeddedDatasource}</td>
                                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{reportSummary.rls}</td>
                                                          </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                <div className="details-section">
                                                    <p className="sub-section-title" style={{color:"white", backgroundColor:"#13455e", padding:"10px", width:"105%", marginTop:"10px", fontSize:"large", fontFamily:"600"}}><strong>Details</strong></p>
                                                    <div id={`details-content-${index}`}>
                                                        {formatList('Dashboards', report.details.dashboards)}
                                                        {formatList('Sheets', report.details.sheets.map((sheet: any) => sheet.worksheet_name))}
                                                        {formatList('Charts', report.details.charts)}
                                                        {formatList('Tables', report.details.tables)}
                                                        {formatList('Published Data Sources', report.details.published_data_sources)}
                                                        {formatList('Embedded Data Sources', report.details.embedded_data_sources)}
                                                        {formatList('Connections', report.details.connections)}
                                                        <p className="sub-section-title"><strong>Live/Extract:</strong></p>
                                                        <p>
                                                            {liveExtractValues.includes("Live")
                                                                ? "Live"
                                                                : liveExtractValues.includes("Extract")
                                                                    ? "Extract"
                                                                    : "None"}
                                                        </p>
                                                        {formatList('Actions', report.details.actions)}
                                                        {formatList('Parameters', report.details.parameters)}
                                                        {formatList('Filters', report.details.filters)}
                                                        {report.details.calculations && report.details.calculations.length > 0 && 
                                                            formatCalculations(report.details.calculations)}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                )}

                {selectedTab === "ai-chat" && (
                    <Card className="glass-card col-span-2">
                        <CardHeader>
                            <CardTitle className="text-blue-900">
                                Ask your questions about uploaded Reports to AI Agent
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col space-y-4">
                            <div
                                id="chatMessages"
                                className="border rounded-lg p-4 bg-gray-50 h-[300px] overflow-y-auto flex-grow"
                            >
                                {chatHistory.length === 0 ? (
                                    <FAQSection childChange={handleChildChange} />
                                ) : (
                                    <ChatResponse chatHistory={chatHistory} />
                                )}
                                
                                {isChatLoading && (
                                    <div className="chat-message loading-message mb-2 p-2 rounded-md bg-gray-100 text-gray-800">
                                        <div className="flex items-center">
                                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-blue-500 mr-2"></div>
                                            <span>Loading...</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center">
                                <Input
                                    id="chatInput"
                                    placeholder="Type your message here..."
                                    className="flex-1 text-sm bg-gray-100 px-3 py-2 rounded-lg border focus:outline-none focus:ring focus:ring-blue-300"
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !isChatLoading) {
                                            handleSendMessage();
                                        }
                                    }}
                                />
                                <Button
                                    variant="ghost"
                                    className="ml-2"
                                    onClick={() => handleSendMessage()}
                                    disabled={isChatLoading}
                                >
                                    <Send className="h-5 w-5 text-blue-500" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
                
                {selectedTab === "summary" && (
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-blue-900">Recommendations</CardTitle>
                            <CardDescription>AI-generated insights</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-sm">
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5"></div>
                                    <p>
                                        Consider using the automated migration tool for basic components
                                    </p>
                                </li>
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5"></div>
                                    <p>Custom SQL queries will require manual translation</p>
                                </li>
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5"></div>
                                    <p>Dashboard layouts will need minor adjustments</p>
                                </li>
                                <li className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5"></div>
                                    <p>Data sources can be mapped automatically with 85% accuracy</p>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default ResultsSection;