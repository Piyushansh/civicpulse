package com.civicpulse.auth;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // This custom method lets us search the database to see if a username already exists!
    boolean existsByUsername(String username);
}
