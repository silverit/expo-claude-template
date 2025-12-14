import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
// import * as MediaLibrary from "expo-media-library";
import { Platform, Alert } from "react-native";
import * as XLSX from "xlsx";

function createMatrixTable(
  groups: any,
  maxSessions: number,
  startIndex: number
) {
  const result: any[] = [];

  // Tạo header row - THÊM cột "Tổng" đầu tiên
  const headerRow: any = { "": "" }; // Cột trống đầu tiên cho label
  groups.forEach((group: any) => {
    headerRow[`Nhóm ${group.group_number}`] = `Nhóm ${group.group_number}`;
  });
  result.push(headerRow);

  // Tạo data rows - THÊM cột trống đầu tiên
  for (let sessionIndex = 0; sessionIndex < maxSessions; sessionIndex++) {
    const row: any = { "": "" }; // Cột trống cho data rows

    groups.forEach((group: any) => {
      const sessions = group.weighing_sessionsCollection.edges;
      const session = sessions[sessionIndex];

      if (session) {
        row[`Nhóm ${group.group_number}`] = parseFloat(
          session.node.gross_weight
        );
      } else {
        row[`Nhóm ${group.group_number}`] = "";
      }
    });

    result.push(row);
  }

  // Thêm hàng tổng - CÓ label "Tổng" ở cột đầu
  const totalRow: any = { "": "Tổng" }; // ← Đặt "Tổng" vào cột đầu tiên
  groups.forEach((group: any) => {
    totalRow[`Nhóm ${group.group_number}`] = parseFloat(group.total_weight);
  });
  result.push(totalRow);

  // Thêm empty row để tách các bảng
  if (startIndex + 5 < groups.length) {
    result.push({}); // Empty row separator
  }

  return result;
}

export function convertOrderDataToMatrix(orderData: any) {
  const groups = orderData.weighing_groupsCollection.edges.map(
    (edge: any) => edge.node
  );
  const matrices: any[] = [];
  const groupsPerTable = 5;
  const maxSessionsPerGroup = 5;

  // Chia groups thành các bảng 5 groups/bảng
  for (let i = 0; i < groups.length; i += groupsPerTable) {
    const currentGroups = groups.slice(i, i + groupsPerTable);
    const matrix = createMatrixTable(currentGroups, maxSessionsPerGroup, i);
    matrices.push(...matrix);
  }

  return matrices;
}

function matrixToCSV(matrixData: any) {
  if (!matrixData || matrixData.length === 0) return "";

  const csvRows = [];

  // UTF-8 BOM
  csvRows.push("\ufeff");

  // Convert each row
  matrixData.forEach((row: any) => {
    if (Object.keys(row).length === 0) {
      // Empty row
      csvRows.push("");
      return;
    }

    const headers = Object.keys(row);
    const values = headers.map((header) => {
      const value = row[header];
      if (value === null || value === undefined || value === "") return "";

      const stringValue = String(value);
      // Escape nếu cần
      if (
        stringValue.includes(",") ||
        stringValue.includes('"') ||
        stringValue.includes("\n")
      ) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    });

    csvRows.push(values.join(","));
  });

  return csvRows.join("\n");
}

/**
 * Share file (fallback method)
 */
async function shareFile(
  csvContent: string,
  filename: string
): Promise<{ success: boolean; path?: string }> {
  try {
    const fileUri = FileSystem.documentDirectory + filename;

    await FileSystem.writeAsStringAsync(fileUri, csvContent, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    const canShare = await Sharing.isAvailableAsync();
    if (!canShare) {
      throw new Error("Sharing not available on this device");
    }

    await Sharing.shareAsync(fileUri, {
      mimeType: "text/csv",
      dialogTitle: "Lưu file CSV",
    });

    return { success: true, path: fileUri };
  } catch (error) {
    console.log("Error sharing file:", error);
    return { success: false };
  }
}

async function shareExcelFile(
  workbook: any,
  filename: string
): Promise<{ success: boolean; path?: string }> {
  try {
    // Generate Excel buffer
    const wbout = XLSX.write(workbook, { type: "base64", bookType: "xlsx" });

    // Create file
    const fileUri = FileSystem.documentDirectory + filename;
    await FileSystem.writeAsStringAsync(fileUri, wbout, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const canShare = await Sharing.isAvailableAsync();
    if (!canShare) {
      throw new Error("Sharing not available on this device");
    }

    await Sharing.shareAsync(fileUri, {
      mimeType:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      dialogTitle: "Lưu file Excel",
    });

    return { success: true, path: fileUri };
  } catch (error) {
    console.log("Error sharing Excel file:", error);
    return { success: false };
  }
}

// export async function exportMatrixToCSV(data: any) {
//   try {
//     // Convert data to matrix format
//     const matrixData = convertOrderDataToMatrix(data);

//     // Convert to CSV
//     const csvContent = matrixToCSV(matrixData);

//     // Create file
//     const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
//     const fullFilename = `Matrix_Can_${data.order_code}_${timestamp}.csv`; // ← Đổi tên biến
//     const fileUri = FileSystem.documentDirectory + fullFilename;

//     // Write file
//     await FileSystem.writeAsStringAsync(fileUri, csvContent, {
//       encoding: FileSystem.EncodingType.UTF8,
//     });

//     // Share file
//     await Sharing.shareAsync(fileUri, {
//       mimeType: "text/csv",
//       dialogTitle: "Xuất bảng matrix CSV",
//     });

//     return { success: true, filename: fullFilename, path: fileUri }; // ← Đổi tên biến
//   } catch (error) {
//     console.log("Error exporting matrix CSV:", error);
//     throw error;
//   }
// }

/**
 * Main export function với download + share options
 */
export async function exportMatrixToCSV(
  data: any,
  saveMethod: "download" | "share" | "both" = "both"
) {
  try {
    // Convert data to matrix format
    const matrixData = convertOrderDataToMatrix(data);
    const csvContent = matrixToCSV(matrixData);

    // Create filename
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const filename = `Matrix_Can_${data.order_code}_${timestamp}.csv`;

    let result = { success: false, filename, path: "", method: "" };

    if (
      Platform.OS === "android" &&
      (saveMethod === "download" || saveMethod === "both")
    ) {
      // Try download first on Android
      console.log("Attempting to save to Downloads...");
      const downloadResult = await saveToDownloads(csvContent, filename);

      if (downloadResult.success) {
        Alert.alert(
          "Thành công",
          `File đã được lưu vào Downloads/${filename}\n\nMở app "File của tôi" để xem file.`,
          [{ text: "OK" }]
        );
        return {
          ...result,
          success: true,
          path: downloadResult.path,
          method: "download",
        };
      } else if (saveMethod === "download") {
        // If download-only failed
        Alert.alert(
          "Lỗi",
          "Không thể lưu file vào Downloads. Vui lòng kiểm tra quyền truy cập."
        );
        return result;
      }
      // If 'both', continue to share fallback
    }

    if (saveMethod === "share" || saveMethod === "both") {
      // Share method (works on all platforms)
      console.log("Using share method...");
      const shareResult = await shareFile(csvContent, filename);

      if (shareResult.success) {
        if (saveMethod === "both") {
          Alert.alert(
            "File đã sẵn sàng",
            "Không thể lưu trực tiếp vào Downloads. Vui lòng chọn nơi lưu file từ dialog chia sẻ.",
            [{ text: "OK" }]
          );
        }
        return {
          ...result,
          success: true,
          path: shareResult.path,
          method: "share",
        };
      }
    }

    // If all methods failed
    Alert.alert("Lỗi", "Không thể xuất file. Vui lòng thử lại.");
    return result;
  } catch (error: any) {
    console.log("Error exporting matrix CSV:", error);
    // Alert.alert("Lỗi", "Có lỗi xảy ra khi xuất file: " + error.message);
    throw error;
  }
}

// // ============================================
// // ANDROID DOWNLOAD FUNCTIONS
// // ============================================

// /**
//  * Check và request permissions cho Android
//  */
// async function requestMediaLibraryPermissions(): Promise<boolean> {
//   try {
//     const { status } = await MediaLibrary.requestPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert(
//         "Cần quyền truy cập",
//         "App cần quyền lưu file để export CSV. Vui lòng cấp quyền trong Settings.",
//         [
//           { text: "Hủy", style: "cancel" },
//           {
//             text: "Mở Settings",
//             onPress: () => {
//               // Có thể dùng Linking.openSettings() nếu có
//             },
//           },
//         ]
//       );
//       return false;
//     }
//     return true;
//   } catch (error) {
//     console.log("Error requesting permissions:", error);
//     return false;
//   }
// }

/**
 * Save file to Downloads folder (Android)
 */
async function saveToDownloads(
  csvContent: string,
  filename: string
): Promise<{ success: boolean; path?: string }> {
  try {
    if (Platform.OS !== "android") {
      // iOS không có Downloads folder, dùng share
      return await shareFile(csvContent, filename);
    }

    // Android: Dùng SAF (Storage Access Framework)
    const permissions =
      await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

    if (!permissions.granted) {
      Alert.alert("Cần quyền truy cập", "Vui lòng chọn thư mục để lưu file");
      return { success: false };
    }

    // Tạo file trong thư mục user đã chọn
    const fileUri = await FileSystem.StorageAccessFramework.createFileAsync(
      permissions.directoryUri,
      filename,
      "text/csv"
    );

    // Ghi nội dung vào file
    await FileSystem.writeAsStringAsync(fileUri, csvContent, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    Alert.alert("Thành công", `File đã được lưu: ${filename}`, [
      { text: "OK" },
    ]);

    return {
      success: true,
      path: fileUri,
    };
  } catch (error) {
    console.log("Error saving to downloads:", error);
    return { success: false };
  }
}

// ============================================
// EXCEL EXPORT FUNCTIONS
// ============================================
/**
 * Style worksheet - basic styling
 */
function styleWorksheet(worksheet: any) {
  const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1");

  // Auto-size columns
  const cols = [];
  for (let C = range.s.c; C <= range.e.c; ++C) {
    let maxWidth = 10;
    for (let R = range.s.r; R <= range.e.r; ++R) {
      const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
      const cell = worksheet[cellAddress];
      if (cell && cell.v) {
        const cellWidth = String(cell.v).length;
        if (cellWidth > maxWidth) maxWidth = cellWidth;
      }
    }
    cols.push({ width: Math.min(maxWidth + 2, 50) });
  }
  worksheet["!cols"] = cols;
}

async function saveExcelToDownloads(
  workbook: any,
  filename: string
): Promise<{ success: boolean; path?: string }> {
  try {
    if (Platform.OS !== "android") {
      return await shareExcelFile(workbook, filename);
    }

    // Android SAF
    const permissions =
      await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

    if (!permissions.granted) {
      Alert.alert("Cần quyền truy cập", "Vui lòng chọn thư mục để lưu file");
      return { success: false };
    }

    // Generate Excel buffer
    const wbout = XLSX.write(workbook, { type: "base64", bookType: "xlsx" });

    // Create file
    const fileUri = await FileSystem.StorageAccessFramework.createFileAsync(
      permissions.directoryUri,
      filename,
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    // Write content
    await FileSystem.writeAsStringAsync(fileUri, wbout, {
      encoding: FileSystem.EncodingType.Base64,
    });

    Alert.alert("Thành công", `File Excel đã được lưu: ${filename}`, [
      { text: "OK" },
    ]);

    return {
      success: true,
      path: fileUri,
    };
  } catch (error) {
    console.log("Error saving Excel to downloads:", error);
    return { success: false };
  }
}

/**
 * Style matrix worksheet với formatting đặc biệt
 */
function styleMatrixWorksheet(worksheet: any) {
  styleWorksheet(worksheet); // Basic styling

  // Highlight total rows - tìm cells có text "Tổng"
  const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1");
  for (let R = range.s.r; R <= range.e.r; ++R) {
    const firstCellAddress = XLSX.utils.encode_cell({ r: R, c: 0 });
    const firstCell = worksheet[firstCellAddress];

    // If row contains "Tổng", apply styling
    if (firstCell && firstCell.v === "Tổng") {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
        if (!worksheet[cellAddress]) continue;

        // Apply bold styling
        worksheet[cellAddress].s = {
          font: { bold: true },
          fill: { fgColor: { rgb: "FFFFCC" } },
        };
      }
    }
  }
}
/**
 * Convert matrix data to Excel workbook
 */
function createExcelWorkbook(orderData: any) {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Matrix data (main sheet)
  const matrixData = convertOrderDataToMatrix(orderData);

  // FIXED: Dùng aoa_to_sheet thay vì json_to_sheet để tránh duplicate headers
  const matrixArray = convertMatrixToArray(matrixData);
  const wsMatrix = XLSX.utils.aoa_to_sheet(matrixArray);

  // Style cho matrix sheet
  styleMatrixWorksheet(wsMatrix);
  XLSX.utils.book_append_sheet(wb, wsMatrix, "Bảng cân matrix");

  return wb;
}
function convertMatrixToArray(matrixData: any[]) {
  const result: any[][] = [];

  matrixData.forEach((row) => {
    if (Object.keys(row).length === 0) {
      // Empty row
      result.push([]);
    } else {
      // Convert object to array of values
      const headers = Object.keys(row);
      const values = headers.map((header) => row[header]);
      result.push(values);
    }
  });

  return result;
}
export async function exportMatrixToExcel(
  data: any,
  saveMethod: "download" | "share" | "both" = "both"
) {
  try {
    // Create Excel workbook
    const workbook = createExcelWorkbook(data);

    // Create filename
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const filename = `BaoCao_Can_${data.order_code}_${timestamp}.xlsx`;

    let result = { success: false, filename, path: "", method: "" };

    if (
      Platform.OS === "android" &&
      (saveMethod === "download" || saveMethod === "both")
    ) {
      // Try download first on Android
      console.log("Attempting to save Excel to Downloads...");
      const downloadResult = await saveExcelToDownloads(workbook, filename);

      if (downloadResult.success) {
        Alert.alert(
          "Thành công",
          `File Excel đã được lưu vào Downloads/${filename}\n\nMở app "File của tôi" để xem file.`,
          [{ text: "OK" }]
        );
        return {
          ...result,
          success: true,
          path: downloadResult.path,
          method: "download",
        };
      } else if (saveMethod === "download") {
        Alert.alert("Lỗi", "Không thể lưu file Excel vào Downloads.");
        return result;
      }
    }

    if (saveMethod === "share" || saveMethod === "both") {
      // Share method
      console.log("Using Excel share method...");
      const shareResult = await shareExcelFile(workbook, filename);

      if (shareResult.success) {
        if (saveMethod === "both") {
          Alert.alert(
            "File Excel đã sẵn sàng",
            "Vui lòng chọn app để mở file Excel (Excel, Sheets, WPS Office, v.v.)",
            [{ text: "OK" }]
          );
        }
        return {
          ...result,
          success: true,
          path: shareResult.path,
          method: "share",
        };
      }
    }

    Alert.alert("Lỗi", "Không thể xuất file Excel.");
    return result;
  } catch (error: any) {
    console.log("Error exporting Excel:", error);
    //   Alert.alert('Lỗi', 'Có lỗi xảy ra khi xuất Excel: ' + error.message);
    throw error;
  }
}
