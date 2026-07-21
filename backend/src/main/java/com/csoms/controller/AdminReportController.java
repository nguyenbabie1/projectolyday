package com.csoms.controller;

import com.csoms.dto.response.DashboardResponse;
import com.csoms.dto.response.ReportResponse;
import com.csoms.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/reports")
public class AdminReportController {

  private final ReportService reportService;

  public AdminReportController(ReportService reportService) {
    this.reportService = reportService;
  }

  @GetMapping("/revenue")
  public ResponseEntity<ReportResponse> revenue(@RequestParam(defaultValue = "DAY") String range) {
    return ResponseEntity.ok(reportService.revenue(range));
  }

  @GetMapping("/dashboard")
  public ResponseEntity<DashboardResponse> dashboard(@RequestParam(defaultValue = "DAY") String range) {
    return ResponseEntity.ok(reportService.dashboard(range));
  }
}
