package com.kmedtech.crud.model;

import com.kmedtech.crud.model.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@ToString(exclude = "users")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, unique = true)
    private String name;

    @Column(name = "description")
    private String description;

    @ManyToMany(mappedBy = "courses")
    private Set<User> users = new HashSet<>();

    // Parameterized constructor (explicit to exclude the 'users' set)
    public Course(String name, String description) {
        this.name = name;
        this.description = description;
    }

    public void addUser(User user) {
        this.users.add(user);
        user.getCourses().add(this);
    }

    public void removeUser(User user) {
        this.users.remove(user);
        user.getCourses().remove(this);
    }
}
