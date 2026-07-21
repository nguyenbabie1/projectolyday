package com.csoms.controller;

import com.csoms.exception.BadRequestException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/uploads")
public class UploadController {

  private static final long MAX_SIZE = 5L * 1024L * 1024L;
  private static final Set<String> ALLOWED_TYPES = Set.of(
      "image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif"
  );

  @Value("${app.upload.dir:uploads}")
  private String uploadDir;

  @PostMapping
  public ResponseEntity<Map<String, String>> upload(@RequestParam("file") MultipartFile file) throws IOException {
    if (file == null || file.isEmpty()) {
      throw new BadRequestException("File không được để trống");
    }
    if (file.getSize() > MAX_SIZE) {
      throw new BadRequestException("File vượt quá 5MB");
    }
    String contentType = file.getContentType();
    if (contentType == null || !ALLOWED_TYPES.contains(contentType.toLowerCase())) {
      throw new BadRequestException("Chỉ chấp nhận file ảnh (png, jpg, jpeg, webp, gif)");
    }

    String original = file.getOriginalFilename() == null ? "" : file.getOriginalFilename();
    String ext = "";
    int dot = original.lastIndexOf('.');
    if (dot >= 0) {
      ext = original.substring(dot).toLowerCase();
    } else if (contentType.contains("/")) {
      ext = "." + contentType.substring(contentType.indexOf('/') + 1).toLowerCase();
      if (ext.contains("jpeg")) ext = ".jpg";
    }
    if (ext.isBlank() || ext.length() > 6) ext = ".jpg";

    String fileName = UUID.randomUUID().toString().replace("-", "") + ext;

    Path dir = Paths.get(uploadDir).toAbsolutePath();
    Files.createDirectories(dir);
    Path target = dir.resolve(fileName);
    Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

    String url = "/uploads/" + fileName;
    return ResponseEntity.ok(Map.of("url", url, "fileName", fileName));
  }
}
