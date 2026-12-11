package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.Modal.Student;
import com.example.demo.Repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepo;

    public StudentService(StudentRepository studentRepo) {
        this.studentRepo = studentRepo;
    }

    public List<Student> getAllStudents() {
        return studentRepo.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepo.findById(id);
    }

    public Student addStudent(Student student) {
        return studentRepo.save(student); 
    }

    public Optional<Student> updateStudent(Long id, Student newData) {
        return studentRepo.findById(id).map(existing -> {
            existing.setName(newData.getName());
            existing.setEmail(newData.getEmail());
            existing.setCourse(newData.getCourse());
            return studentRepo.save(existing);
        });
    }

    public boolean deleteStudent(Long id) {
        if (!studentRepo.existsById(id)) {
            return false;
        }
        studentRepo.deleteById(id);
        return true;
    }
}
